use app::models::{Block, Section, SectionKey, User};
use app::seeders;
use laravel::http::client::Attachment;
use laravel::model::create;
use laravel::storage;
use laravel::testing::prelude::*;

async fn admin() -> laravel::Result<User> {
    create!(User::factory() { email: "admin@example.com" }).await
}

async fn section(key: SectionKey) -> laravel::Result<Section> {
    Ok(Section::first_where(Section::key.eq(key))
        .await?
        .expect("seeded section"))
}

#[laravel::test]
async fn guests_are_sent_to_the_login_page(app: Application) {
    app.get("/admin").await.assert_redirect_to("/admin/login");
    app.get("/admin/sections/hero").await.assert_redirect_to("/admin/login");
}

#[laravel::test]
async fn an_admin_can_sign_in(app: Application) -> laravel::Result<()> {
    admin().await?;

    app.post("/admin/login")
        .form([("email", "admin@example.com"), ("password", "password")])
        .await
        .assert_redirect_to("/admin");

    Ok(())
}

#[laravel::test]
async fn an_admin_sees_every_module(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;

    app.get("/admin")
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Admin/Sections/Index")
        .has_count("sections", 9);

    app.get("/admin/sections/services")
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Admin/Sections/Show")
        .has_count("blocks", 8)
        .equals("fixed", false);

    Ok(())
}

#[laravel::test]
async fn an_admin_can_edit_a_section_heading(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;

    app.put("/admin/sections/contact")
        .acting_as(&user)
        .form([
            ("title", "Talk to (us)"),
            ("content", "We reply fast."),
            ("url", "mailto:sales@example.com"),
        ])
        .await
        .assert_redirect_to("/admin/sections/contact");

    let contact = section(SectionKey::Contact).await?;
    assert_eq!(contact.title.as_deref(), Some("Talk to (us)"));
    assert_eq!(contact.url.as_deref(), Some("mailto:sales@example.com"));

    Ok(())
}

#[laravel::test]
async fn an_admin_can_add_an_item_with_an_image(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let disk = storage::fake("public")?;
    let user = admin().await?;

    app.post("/admin/sections/facilities/blocks")
        .acting_as(&user)
        .form([
            ("title", "Workshop"),
            ("content", "On site"),
            ("url", "https://example.com"),
            ("order", "5"),
        ])
        .attach("image", Attachment::fake_image("workshop.png", 400, 300))
        .await
        .assert_redirect_to("/admin/sections/facilities");

    let block = Block::first_where(Block::title.eq("Workshop"))
        .await?
        .expect("block created");
    let image = block.image.expect("image stored");
    assert_eq!(block.position, 4);
    assert!(image.starts_with("/storage/content/"));
    disk.assert_exists(image.trim_start_matches("/storage/")).await;

    Ok(())
}

#[laravel::test]
async fn an_admin_can_edit_and_delete_an_item(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;
    let brand = Block::first_where(Block::title.eq("Bell1"))
        .await?
        .expect("seeded brand");

    app.put(format!("/admin/blocks/{}", brand.id))
        .acting_as(&user)
        .form([
            ("title", "Bell One"),
            ("url", "https://bell.example.com"),
            ("order", "1"),
            ("remove_image", "1"),
        ])
        .await
        .assert_redirect_to("/admin/sections/brands");

    let brand = Block::find(brand.id).await?.expect("still there");
    assert_eq!(brand.title, "Bell One");
    assert_eq!(brand.image, None);

    app.delete(format!("/admin/blocks/{}", brand.id))
        .acting_as(&user)
        .await
        .assert_redirect_to("/admin/sections/brands");

    assert!(Block::find(brand.id).await?.is_none());

    Ok(())
}

#[laravel::test]
async fn the_admin_forms_can_save_with_a_json_body(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;

    app.post("/admin/sections/hero?_method=put")
        .acting_as(&user)
        .json(serde_json::json!({ "title": "Proud Repsol partner", "content": null, "url": "#services" }))
        .await
        .assert_redirect_to("/admin/sections/hero");

    let hero = section(SectionKey::Hero).await?;
    assert_eq!(hero.title.as_deref(), Some("Proud Repsol partner"));
    assert_eq!(hero.image.as_deref(), Some("/images/pli/hero.jpg"));

    Ok(())
}

#[laravel::test]
async fn links_must_use_a_safe_scheme(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;

    app.put("/admin/sections/contact")
        .acting_as(&user)
        .form([("title", "Hi"), ("url", "javascript:alert(1)")])
        .await
        .assert_invalid(&["url"]);

    Ok(())
}

#[laravel::test]
async fn fixed_modules_cannot_gain_or_lose_items(app: Application) -> laravel::Result<()> {
    app.seed(seeders::content).await;
    let user = admin().await?;
    let step = Block::first_where(Block::title.eq("Berth"))
        .await?
        .expect("seeded step");

    app.post("/admin/sections/process/blocks")
        .acting_as(&user)
        .form([("title", "Ship"), ("order", "4")])
        .await
        .assert_not_found();

    app.delete(format!("/admin/blocks/{}", step.id))
        .acting_as(&user)
        .await
        .assert_not_found();

    Ok(())
}

use app::seeders;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders(app: Application) {
    app.get("/").await.assert_ok();
}

#[laravel::test]
async fn the_home_page_shows_the_stored_content(app: Application) {
    app.seed(seeders::content).await;

    app.get("/")
        .await
        .assert_inertia()
        .component("Home")
        .has_count("sections", 9)
        .equals("sections.0.key", "hero")
        .equals("sections.0.blocks.0.title", "Blending");
}

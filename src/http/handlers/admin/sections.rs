use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::actions::images;
use crate::models::{Block, Section};

pub mod blocks;

#[laravel::input(fills = Section)]
#[validate(authenticated)]
pub struct EditSection {
    #[validate(max_length(255))]
    pub title: Option<String>,
    #[validate(max_length(2000))]
    pub content: Option<String>,
    #[validate(max_length(2048), starts_with("https://", "http://", "/", "#", "mailto:", "tel:"))]
    pub url: Option<String>,
    #[fill(skip)]
    #[validate(image, max_kilobytes(5120))]
    pub image: Option<UploadedFile>,
    #[fill(skip)]
    #[serde(default)]
    pub remove_image: bool,
}

#[laravel::auth::page(home)]
pub async fn index() -> laravel::Result<Page> {
    let sections = Section::query()
        .with(Section::blocks.query(|blocks| blocks.order_by(Block::position).order_by(Block::id)))
        .order_by(Section::position)
        .get()
        .await?;

    Ok(inertia::render("Admin/Sections/Index", props! { sections }))
}

pub async fn show(section: Section) -> laravel::Result<Page> {
    let blocks = section
        .blocks()
        .order_by(Block::position)
        .order_by(Block::id)
        .get()
        .await?;
    let fixed = section.key.has_fixed_items();
    let menu = Section::menu().await?;

    Ok(inertia::render(
        "Admin/Sections/Show",
        props! { section, blocks, fixed, menu },
    ))
}

pub async fn update(mut section: Section, Valid(input): Valid<EditSection>) -> laravel::Result<Redirect> {
    let image = images::replace(section.image.as_deref(), input.image.as_ref(), input.remove_image).await?;

    update!(section { image, ..&input }).await?;

    inertia::flash("toast", "Section saved.")?;

    Ok(redirect!(show, &section))
}

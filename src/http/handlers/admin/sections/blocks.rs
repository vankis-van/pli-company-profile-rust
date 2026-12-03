use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::actions::images;
use crate::http::handlers::admin::sections;
use crate::models::{Block, Section};

#[laravel::input(fills = Block)]
#[validate(authenticated)]
pub struct BlockForm {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(2000))]
    pub content: Option<String>,
    #[validate(max_length(2048), starts_with("https://", "http://", "/", "#", "mailto:", "tel:"))]
    pub url: Option<String>,
    #[fill(skip)]
    #[validate(min_value(1), max_value(999))]
    pub order: i32,
    #[fill(skip)]
    #[validate(image, max_kilobytes(5120))]
    pub image: Option<UploadedFile>,
    #[fill(skip)]
    #[serde(default)]
    pub remove_image: bool,
}

pub async fn create(section: Section) -> laravel::Result<Page> {
    laravel::abort_if(section.key.has_fixed_items(), 404)?;

    let position = section.blocks().count().await? as i32;
    let menu = Section::menu().await?;

    Ok(inertia::render(
        "Admin/Blocks/Form",
        props! { section, block => None::<Block>, position, menu },
    ))
}

pub async fn store(section: Section, Valid(input): Valid<BlockForm>) -> laravel::Result<Redirect> {
    laravel::abort_if(section.key.has_fixed_items(), 404)?;

    let image = images::replace(None, input.image.as_ref(), false).await?;

    create!(Block {
        section: &section,
        image,
        position: input.order - 1,
        ..&input
    })
    .await?;

    inertia::flash("toast", "Item added.")?;

    Ok(redirect!(sections::show, &section))
}

pub async fn edit(block: Block) -> laravel::Result<Page> {
    let section = Section::find_or_fail(block.section_id).await?;
    let position = block.position;
    let menu = Section::menu().await?;

    Ok(inertia::render(
        "Admin/Blocks/Form",
        props! { section, block => Some(block), position, menu },
    ))
}

pub async fn update(mut block: Block, Valid(input): Valid<BlockForm>) -> laravel::Result<Redirect> {
    let section = Section::find_or_fail(block.section_id).await?;
    let image = images::replace(block.image.as_deref(), input.image.as_ref(), input.remove_image).await?;

    update!(block {
        image,
        position: input.order - 1,
        ..&input
    })
    .await?;

    inertia::flash("toast", "Item saved.")?;

    Ok(redirect!(sections::show, &section))
}

pub async fn destroy(block: Block) -> laravel::Result<Redirect> {
    let section = Section::find_or_fail(block.section_id).await?;
    laravel::abort_if(section.key.has_fixed_items(), 404)?;

    let image = block.image.clone();
    block.delete().await?;
    images::discard(image.as_deref()).await?;

    inertia::flash("toast", "Item deleted.")?;

    Ok(redirect!(sections::show, &section))
}

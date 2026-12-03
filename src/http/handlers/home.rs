use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{Block, Section};

pub async fn show() -> laravel::Result<Page> {
    let sections = Section::query()
        .with(Section::blocks.query(|blocks| blocks.order_by(Block::position).order_by(Block::id)))
        .order_by(Section::position)
        .get()
        .await?;

    Ok(inertia::render("Home", props! { sections }))
}

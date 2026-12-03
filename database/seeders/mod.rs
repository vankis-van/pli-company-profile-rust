use laravel::db::seeder;
use laravel::model::create;

use crate::models::User;

mod content;

pub use content::content;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    // User::factory().count(10).create().await?;

    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    content().await?;

    Ok(())
}

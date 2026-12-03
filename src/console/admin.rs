use laravel::console::{Console, command};
use laravel::model::create;

use crate::models::User;

/// Create a user who can sign in to the admin panel.
#[command("admin:create")]
pub async fn create_admin(console: &mut Console) -> laravel::Result<()> {
    let name = console.ask("Name").required(true).await?;
    let email = console
        .ask("Email address")
        .required(true)
        .validate(|email: &String| {
            if email.contains('@') {
                Ok(())
            } else {
                Err("Enter an email address.")
            }
        })
        .await?
        .to_lowercase();
    let password = console
        .password("Password")
        .required(true)
        .validate(|password: &String| {
            if password.len() >= 8 {
                Ok(())
            } else {
                Err("Use at least eight characters.")
            }
        })
        .await?;

    if User::first_where(User::email.eq(&email)).await?.is_some() {
        console.error("A user with that email already exists.");
        return Ok(());
    }

    create!(User {
        name: &name,
        email: &email,
        email_verified_at: laravel::now(),
        password: &password,
    })
    .await?;

    console.success("Admin user created. Sign in at /admin.");

    Ok(())
}

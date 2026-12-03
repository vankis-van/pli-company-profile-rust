use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;
use laravel::routing::{Action, resource};

use crate::http::handlers::admin::{sections, session};
use crate::http::handlers::home;

pub fn routes(route: &mut Router) {
    route.get("/", home::show);

    route.prefix("/admin").group(|route| {
        route.middleware(RedirectIfAuthenticated).group(|route| {
            route.get("/login", session::create);
            route.post("/login", session::store);
        });

        route.middleware(Authenticate).group(|route| {
            route.post("/logout", session::destroy);
            route.get("/", sections::index);
            resource!(sections::{show, update});
            resource!(sections::blocks)
                .shallow()
                .except([Action::Index, Action::Show]);
        });
    });

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}

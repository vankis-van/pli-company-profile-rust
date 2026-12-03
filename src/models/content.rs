use laravel::model::{BelongsTo, HasMany, model};
use laravel::prelude::*;
use laravel::time::Timestamp;
use laravel::url::RouteParam;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SectionKey {
    Hero,
    Numbers,
    Services,
    Process,
    Markets,
    Facilities,
    Brands,
    Location,
    Contact,
}

impl RouteParam for SectionKey {
    fn to_route_param(&self) -> String {
        serde_json::to_value(self)
            .ok()
            .and_then(|key| key.as_str().map(str::to_owned))
            .unwrap_or_default()
    }
}

impl SectionKey {
    /// The process steps and map pins are tied to animations and coordinates in the page, so editors
    /// may change them but not add or remove them...
    pub fn has_fixed_items(self) -> bool {
        matches!(self, Self::Process | Self::Location | Self::Contact)
    }
}

#[model(route_key = "key")]
pub struct Section {
    pub id: i64,
    pub key: SectionKey,
    #[default]
    pub position: i32,
    pub name: String,
    pub title: Option<String>,
    pub content: Option<String>,
    pub image: Option<String>,
    pub url: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub blocks: HasMany<Block>,
}

#[model]
pub struct Block {
    pub id: i64,
    pub section_id: i64,
    #[default]
    pub position: i32,
    pub title: String,
    pub content: Option<String>,
    pub image: Option<String>,
    pub url: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub section: BelongsTo<Section>,
}

impl Section {
    /// Every section in page order, for the admin sidebar.
    pub async fn menu() -> laravel::Result<Vec<Section>> {
        Section::query().order_by(Section::position).get().await
    }
}

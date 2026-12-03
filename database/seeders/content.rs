use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Block, Section, SectionKey};

struct Item {
    title: &'static str,
    content: Option<&'static str>,
    image: Option<&'static str>,
}

const fn item(title: &'static str, content: Option<&'static str>, image: Option<&'static str>) -> Item {
    Item { title, content, image }
}

/// The home page's launch copy. Sections that already exist are left alone so editors' changes survive a re-seed.
#[seeder(without_events)]
pub async fn content() -> laravel::Result<()> {
    for (position, (key, name, title, content, image, url, items)) in sections().into_iter().enumerate() {
        if Section::first_where(Section::key.eq(key)).await?.is_some() {
            continue;
        }

        let section = create!(Section {
            key,
            position: position as i32,
            name,
            title,
            content,
            image,
            url,
        })
        .await?;

        for (position, item) in items.into_iter().enumerate() {
            create!(Block {
                section: &section,
                position: position as i32,
                title: item.title,
                content: item.content,
                image: item.image,
            })
            .await?;
        }
    }

    Ok(())
}

type SectionSeed = (
    SectionKey,
    &'static str,
    Option<&'static str>,
    Option<&'static str>,
    Option<&'static str>,
    Option<&'static str>,
    Vec<Item>,
);

fn sections() -> Vec<SectionSeed> {
    vec![
        (
            SectionKey::Hero,
            "Hero",
            Some("Member of the Repsol group"),
            Some("Lube-oil blending and bulk liquid storage on one site in Indonesia."),
            Some("/images/pli/hero.jpg"),
            Some("#services"),
            [
                "Blending",
                "Bulk storage",
                "Jetty",
                "Drum filling",
                "Small packs",
                "Laboratory",
                "Warehousing",
                "Tank farm",
            ]
            .map(|word| item(word, None, None))
            .into(),
        ),
        (
            SectionKey::Numbers,
            "Numbers",
            None,
            None,
            None,
            None,
            vec![
                item("14", Some("Base oil tanks"), None),
                item("17,000 t", Some("Storage capacity"), None),
                item("<1 km", Some("Jetty to plant"), None),
                item("41,600 m²", Some("Integrated site"), None),
            ],
        ),
        (
            SectionKey::Services,
            "Services",
            Some("Eight services, (one) site"),
            Some("One accountable team from berth to dispatch."),
            None,
            Some("#contact"),
            vec![
                item("Blending", Some("Batch and in-line, recipe controlled."), None),
                item("Bulk storage", Some("Segregated tanks, heating, nitrogen."), None),
                item("Jetty handling", Some("Berthing, loading, discharge."), None),
                item("Drum filling", Some("Weighed, sealed, traceable."), None),
                item("Small packs", Some("Pails, jerrycans, bottles."), None),
                item("Warehousing", Some("Stock reports, truck scheduling."), None),
                item("Lab testing", Some("Certificate of analysis per batch."), None),
                item("Tank operations", Some("Gauging and custody transfer, 24/7."), None),
            ],
        ),
        (
            SectionKey::Process,
            "Our Process",
            Some("Berth, store, (fill)"),
            None,
            None,
            None,
            vec![
                item("Berth", Some("Tankers discharge at our jetty."), None),
                item("Store", Some("14 segregated base oil tanks."), None),
                item("Blend & fill", Some("Weighed, sealed, lab-tested."), None),
            ],
        ),
        (
            SectionKey::Markets,
            "Markets",
            Some("Lubricants for every (machine)"),
            None,
            None,
            None,
            vec![
                item(
                    "Automotive",
                    Some("Gasoline, diesel and driven-engine oils, API and SAE grades."),
                    Some("/images/pli/market-automotive.jpg"),
                ),
                item(
                    "Industrial",
                    Some("Gear, turbine, hydraulic, compressor and heat transfer oils."),
                    Some("/images/pli/hero.jpg"),
                ),
                item(
                    "Marine",
                    Some("2-stroke and 4-stroke oils for vessels and fishing fleets."),
                    Some("/images/pli/market-marine.jpg"),
                ),
                item(
                    "Metal working",
                    Some("Stamping, punching and rolling oils."),
                    Some("/images/pli/market-metalworking.jpg"),
                ),
            ],
        ),
        (
            SectionKey::Facilities,
            "Facilities",
            Some("Everything on → one site"),
            None,
            None,
            None,
            vec![
                item(
                    "Tank farm",
                    Some("17,000 t"),
                    Some("/images/pli/facility-tank-farm.jpg"),
                ),
                item("Jetty", Some("<1 km"), Some("/images/pli/facility-jetty.jpg")),
                item("Laboratory", Some("Every batch"), Some("/images/pli/facility-lab.jpg")),
                item(
                    "Filling lines",
                    Some("Drums · packs"),
                    Some("/images/pli/facility-filling.jpg"),
                ),
            ],
        ),
        (
            SectionKey::Brands,
            "Brands",
            Some("Brands blended at PLI"),
            None,
            None,
            None,
            vec![
                item("United Oil", None, Some("/images/pli/brands/united-oil.png")),
                item("Bell1", None, Some("/images/pli/brands/bell1.png")),
                item("US Lube", None, Some("/images/pli/brands/us-lube.png")),
                item("Hydropure", None, Some("/images/pli/brands/hydropure.png")),
                item("Ichiro", None, Some("/images/pli/brands/ichiro.png")),
                item("Repsol Lubricants", None, Some("/images/pli/brands/repsol.png")),
            ],
        ),
        (
            SectionKey::Location,
            "Location",
            Some("Our (Location)"),
            None,
            None,
            None,
            vec![
                item("Plant & terminal", Some("Bojonegara, Cilegon"), None),
                item("Jakarta office", Some("Kamal Muara, Jakarta Utara"), None),
            ],
        ),
        (
            SectionKey::Contact,
            "Contact",
            Some("Bring the volume. We (blend) it."),
            Some("Replies within one working day."),
            None,
            Some("mailto:enquiry@pli-corp.com"),
            vec![],
        ),
    ]
}

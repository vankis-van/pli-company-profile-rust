use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("sections", |table| {
            table.id();
            table.string("key").unique();
            table.integer("position").default(0);
            table.string("name");
            table.string("title").nullable();
            table.text("content").nullable();
            table.string("image").nullable();
            table.string("url").length(2048).nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("blocks", |table| {
            table.id();
            table.foreign_id("section_id").constrained().cascade_on_delete();
            table.integer("position").default(0);
            table.string("title");
            table.text("content").nullable();
            table.string("image").nullable();
            table.string("url").length(2048).nullable();
            table.timestamps();

            table.index(["section_id", "position"]);
        })
        .await
}

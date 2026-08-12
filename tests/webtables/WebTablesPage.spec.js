import { test } from "@playwright/test"
import { WebTablesPage } from "../../pages/webtables/WebTablesPage.js"

test.describe ("verify", ()=>
{

    test("verify webtable", async({page})=>
    {

        const verify    =   new WebTablesPage(page)

        await verify.goto_webtable_page()

        await verify.add_data_webtable_page()

        await verify.verify_webtable_page()

        await verify.delet_record()

    })

})
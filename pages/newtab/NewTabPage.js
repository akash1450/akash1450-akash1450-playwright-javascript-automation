import { expect } from "@playwright/test"
import { BasePage } from "../../pages/BasePage.js"
import { NEW_TAB_URL } from "../../utils/constants.js"
import new_tab_data from "../../testdata/new_tab_data.json" 

export class NewTabPage extends BasePage 
{

    constructor (page)
    {

        super (page)

        this.newTabLink         =       this.page.locator('[href="/windows/new"]')
        

    }

    async goto_new_tab_page ()
    {

        await this.navigate(NEW_TAB_URL)

    }

    async verify_new_tab ()
    {

        const [newPage] = await Promise.all([

            this.page.context().waitForEvent("page"),
            this.newTabLink.click()

        ])
        await newPage.waitForLoadState()

        const heading = newPage.locator("h3")

        await expect(heading).toHaveText(new_tab_data.expectedHeading)



    }



}
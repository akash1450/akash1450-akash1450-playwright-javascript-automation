import { test , expect } from "@playwright/test"
import { NewTabPage } from "../../pages/newtab/NewTabPage.js"

test.describe ("Verify New Browser Tab" , ()=>
{

    test("Open New Tab" , async({page})=>
    {

        const np = new NewTabPage(page)

        await np.goto_new_tab_page()

        await np.verify_new_tab()

    })

})
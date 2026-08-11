import { expect , test } from "@playwright/test"
import { IFramePage } from "../../pages/iframe/IFramePage.js"
import { describe } from "node:test"

test.describe ("verify" , ()=>
{

test("verify_iframe" , async({page})=>
{

   const ifr = new IFramePage(page)

   await ifr.goto_iframe_page()

   await ifr.verify_iframe()

   await page.waitForTimeout(3000)

})

})

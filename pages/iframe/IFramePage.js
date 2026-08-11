import { expect } from "@playwright/test"
import { BasePage } from "../BasePage"
import { IFRAME_URL } from "../../utils/constants.js"
import iframe_data from "../../testdata/iframe_data.json"

export class IFramePage extends BasePage
{

    constructor (page)
    {

        super (page)

        this.editor_frame       =       this.page.frameLocator("#basic-example_ifr")

    }

    async goto_iframe_page()
    {

        await this.navigate(IFRAME_URL)

    }

    async verify_iframe()
    {

        await this.editor_frame.locator("#tinymce").fill(iframe_data.text_data)


    }

}
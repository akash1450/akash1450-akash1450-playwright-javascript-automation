import { expect } from "@playwright/test";
import { BasePage } from "../BasePage.js";
import { WEB_TABLES_URL } from "../../utils/constants.js";
import webtables_data from "../../testdata/webtables_data.json";

export class WebTablesPage extends BasePage 
{

    constructor(page) 
    {
        super(page)

        this.addbtn         =       this.page.locator("#addNewRecordButton");

        this.firstname      =       this.page.locator("#firstName");

        this.lastname       =       this.page.locator("#lastName");

        this.email          =       this.page.locator("#userEmail");

        this.age            =       this.page.locator("#age");

        this.salary         =       this.page.locator("#salary");

        this.department     =       this.page.locator("#department");

        this.submitbtn      =       this.page.locator("#submit");

        this.tbl            =       this.page.locator("//table")

        this.del_tbl        =       this.page.locator("#delete-record-4")
    }

    async goto_webtable_page() 
    {

        await this.navigate(WEB_TABLES_URL);

    }

    async add_data_webtable_page() {

        await this.addbtn.click();

        await this.firstname.fill(webtables_data.fn);

        await this.lastname.fill(webtables_data.ln);

        await this.email.fill(webtables_data.em);

        await this.age.fill(webtables_data.ag);

        await this.salary.fill(webtables_data.sal);

        await this.department.fill(webtables_data.dep);

        await this.submitbtn.click();
    }

    async verify_webtable_page()
    {

        await expect(this.tbl).toContainText(webtables_data.fn)

    }

    async delet_record()
    {

        await this.del_tbl.click()

    }
}
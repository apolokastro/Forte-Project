import { Page } from "@playwright/test";

export class HomePage {

    readonly page:Page

    constructor(page:Page){
        this.page = page;
    }

    async searchMovie(movieName: string){
        await this.page.getByTestId('suggestion-search').fill(movieName);
    }

    async clickResultMatch(movieName: string){
        await this.page.getByRole('link', { name: movieName }).first().click();
    }

    async clickMenuButton(){
        await this.page.getByText('Menu').click();
    }

    async clickTop250Movies(){
        await this.page.getByLabel('Go to Top 250 movies').click();
    }
}
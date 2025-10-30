import { Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class TopMovies {

    readonly page:Page

    constructor(page:Page){
        this.page = page;
    }

    async clickFirstMovie(){
        await this.page.getByTestId('chart-layout-parent').getByRole('link').first().click();
    }

    async verifyMovieTitle(movieName: string){
        await expect(this.page.getByRole('heading', {name: movieName})).toBeVisible();
    }

    async verifyRatingLabel(){
        await expect(this.page.getByRole('link', { name: 'View User Ratings' })).toBeVisible();
    }

    async verifyReleaseYearLabel(year: string){
        await expect(this.page.getByRole('link', { name: year }).first()).toBeVisible();
    }
}
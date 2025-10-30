import { test, expect } from '@playwright/test';
import { HomePage } from '../pageObjects/HomePage';
import { TopMovies } from '../pageObjects/TopMovies';

const data = JSON.parse(JSON.stringify(require("../testData/testdata.json")))

test('Search and Validate Movie', async ({page}) => {
  const homePage = new HomePage(page);

  //Navigating to IMDb using baseURL defined in plawright.config.ts
  await page.goto('');

  //Search for a movie title (e.g., Inception)
  // await page.getByTestId('suggestion-search').fill('Inception');
  homePage.searchMovie(data.test1.movieName);

  // Method to press Enter keyboard button
  await page.keyboard.press('Enter');

  //Click on the movie from the search results
  homePage.clickResultMatch(data.test1.movieName);
  
  //Validate that the movie title on the details page matches the search keyword.
  await expect(page.getByRole('heading', { name: data.test1.movieName }).first()).toBeVisible();
  
  await page.waitForTimeout(3000);
});

test('Navigate Top 250 Movies', async ({page}) => {
  const homePage = new HomePage(page);
  const topMovies = new TopMovies(page);
  //Navigating to IMDb using baseURL defined in plawright.config.ts
  await page.goto('');

  //Clicking menu button
  homePage.clickMenuButton();
  
  //Go to the IMDb Top 250 Movies page
  homePage.clickTop250Movies();

  const movie: string | null = await page.getByTestId('chart-layout-parent').getByRole('link').getByRole('heading').first().textContent();
  const movieName: string = movie ?? "default";
  
  //Click on the first movie in the list
  topMovies.clickFirstMovie();

  //Verify Movie title is visible
  topMovies.verifyMovieTitle(movieName);

  //Verify Rating is displayed
  topMovies.verifyRatingLabel();

  //Verify Year of release is shown
  topMovies.verifyReleaseYearLabel(data.test2.releaseYear);
  
  await page.waitForTimeout(3000);

});
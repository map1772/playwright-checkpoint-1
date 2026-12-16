export class CatalogPage {
  constructor(page) {
    this.page = page;
  }

  getProductCard(name) {
    return this.page
      .getByRole('link')
      .filter({ has: this.page.getByText(name, { exact: true }) });
  }

  getAllProductCards() {
    return this.page
      .getByRole('link')
      .filter({ has: this.page.getByRole('button', { name: 'Add to cart' }) });
  }

  async search(query) {
    // BEGIN
    await this.page.getByRole('textbox').first().fill(query);
    // END
  }

  async selectBrand(brand) {
    // BEGIN
    const checkbox = this.page.getByRole('checkbox', { name: brand, exact: true });
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
    // END
  }

  async openProduct(name) {
    // BEGIN
    await this.page.getByText(name, { exact: true }).first().click();
    // END
  }

  async nextPage() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Next' }).first().click();
    // END
  }
}

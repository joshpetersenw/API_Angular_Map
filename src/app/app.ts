import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Svg } from './svg/svg';

@Component({
  imports: [CommonModule, Svg],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  countryName: string = '';
  countryCapital: string = '';
  countryRegion: string = '';
  countryIncome: string = '';
  countryLongitude: string = '';
  countryLatitude: string = '';

  onCountrySelect(countryId: string) {
    const fetchPromise = fetch(
      `https://api.worldbank.org/v2/country/${countryId}?format=json`
    );

    fetchPromise
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data && data[1] && data[1][0]) {
          const country = data[1][0];
          this.countryName = country.name;
          this.countryCapital = country.capitalCity;
          this.countryRegion = country.region.value;
          this.countryIncome = country.incomeLevel.value;
          this.countryLongitude = country.longitude;
          this.countryLatitude = country.latitude;
        }
      })
      .catch((error) => {
        console.error(`Could not get country data: ${error}`);
      });
  }
}
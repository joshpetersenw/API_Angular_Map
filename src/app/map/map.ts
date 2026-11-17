import { ChangeDetectorRef, Component } from '@angular/core';
import { Svg } from '../svg/svg';
import { CommonModule } from '@angular/common';
import { CountryService } from '../country.service';

@Component({
  imports: [Svg, CommonModule],
  selector: 'app-map',
  styleUrl: './map.css',
  templateUrl: './map.html',
  standalone: true,
})
export class Map {
  countryName: string = '';
  countryCapital: string = '';
  countryRegion: string = '';
  countryIncome: string = '';
  countryLongitude: string = '';
  countryLatitude: string = '';

  constructor(private countryService: CountryService, private cdr: ChangeDetectorRef){}

  onCountrySelect(countryId: string) {
    this.countryService.getCountryData(countryId).subscribe({
      next: (data: any) => {
        if (data && data[1] && data[1][0]) {
          const country = data[1][0];
          this.countryName = country.name;
          this.countryCapital = country.capitalCity;
          this.countryRegion = country.region.value;
          this.countryIncome = country.incomeLevel.value;
          this.countryLongitude = country.longitude;
          this.countryLatitude = country.latitude;
          this.cdr.detectChanges();
        } else {
          this.resetCountryData();
        }
      },
      error: (error) => {
        console.error(`Could not get country data: ${error}`);
        this.resetCountryData();
        this.cdr.detectChanges();
      }
    });
  }

  resetCountryData() {
    this.countryName = 'Data not available for this region';
    this.countryCapital = '';
    this.countryRegion = '';
    this.countryIncome = '';
    this.countryLongitude = '';
    this.countryLatitude = '';
  }
}

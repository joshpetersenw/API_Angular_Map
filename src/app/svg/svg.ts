import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-svg',
  styleUrl: './svg.css',
  templateUrl: './svg.html',
})
export class Svg {
  onMouseEnter (){
    console.log("onMouseEnter Working")
  }
  onMouseLeave (){
    console.log("onMouseLeave Working")
  }
  onMouseClick (event: PointerEvent){
    //(event.currentTarget as HTMLElement).getAttribute("name")
    const fetchPromise = fetch(
      `https://api.worldbank.org/v2/country/${(event.currentTarget as HTMLElement).id}?format=json`
    );
    fetchPromise
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

    return response.json()

    })
    .then((data) => {
      let countryName = data[1][0].name;
      let countryCapital = data[1][0].capitalCity;
      let countryRegion = data[1][0].region.value;
      let countryIncome = data[1][0].incomeLevel.value;
      let countryLongitude = data[1][0].longitude
      let countryLatitude = data[1][0].latitude
      console.log(countryCapital, countryIncome, countryName, countryLatitude, countryLongitude, countryRegion)
    })

    .catch((error) => {
      console.error(`Could not get products: ${error}`);
    });

    
  }
}
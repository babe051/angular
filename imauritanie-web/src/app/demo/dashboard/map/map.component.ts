import { Component, OnInit } from '@angular/core';
import { MapServices } from '../map/MapServices';
import * as L from 'leaflet'
import 'leaflet.markercluster';
import 'leaflet-routing-machine';

import { MapAgreeService } from '../map-agree/MapAgreeService';
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';
import { identifierModuleUrl } from '@angular/compiler';
import { IndexService } from '../index/IndexServices';
import { DashAnalyticsComponent } from 'src/app/demo/dashboard/dash-analytics/dash-analytics.component';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
  providers: [NgbDropdownConfig],

})
export class MapComponent implements OnInit {
  map: L.Map;
  markers: L.LayerGroup;
  window = window;

  smallIcon = new L.Icon({
    iconUrl : "assets/images/markers/blue.png",
  });
  smallGreenIcon = new L.Icon({
    iconUrl : "assets/images/markers/depart.png",
  });
  smallPointtIcon = new L.Icon({
    iconUrl : "assets/images/markers/point.png",
    iconSize: [11, 11],
  });
  constructor() { }

  initMap() {
    this.markers = new L.LayerGroup();
    this.map = new L.Map("map");
    let layer = new L.TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { minZoom: 9, attribution: "Selampay" })
    layer.addTo(this.map);

    

    // var legend = new L.Control({position: 'topright'}); 
    // legend.onAdd = function (map) {
    //     var div = L.DomUtil.create('div', 'info legend');
    //     div.innerHTML = "<div><button  type='button' class='btn btn-icon' style='background-color: transparent;border: 2px solid green' ><i class='feather icon-maximize-2' ></i></button></div>"
    //     div.addEventListener("click", async () => {
    //       var mapid = document.getElementById("map");
          
    //       if (document.fullscreenElement) {

    //         document.exitFullscreen()
    //       } else {
            
    //         mapid.requestFullscreen();
            
    //       }
    //     })
    //     return div; 
    // };  
    // legend.addTo(this.map);
    
    this.map.setView(
      new L.LatLng(18.079181214135577, -15.96642281860113),
      12
    )
  }
 
  ngOnInit() {
    this.initMap();
    MapServices.getEmittedValue().subscribe(item => {
      switch (true) {
        case item.traceRoute:
          let coordinates1 = item.coordinates1;
          let coordinates2 = item.coordinates2;
          this.traceRoute(coordinates1, coordinates2)
          break;
        case item.addMarker: 
          let coordinates = item.coordinates;
          let coordinatesPre = item.coordinatesPre;
          let id = item.id;
          let zoom = item.zoom
          let index = item.index
          let hour = item.hour
          let icon = item.icon
          this.addMarker(coordinates, coordinatesPre, id, zoom, index, hour, icon)
          break;
        case item.calculateDistance:
          let latA = item.latA;
          let latB = item.latB;
          this.calculateDistance(latA, latB)
          break;
        case item.resize:
          this.resize();
          break;
        case item.removeMarker:
          this.removeAllMarker()
          break;
        case item.initMap:
          this.initMap();
          break;
        case item.setNewView:
          let marker = item.marker
          let coords = item.coordinates;
          let zoomIn = item.zoom;
          this.setNewView(coords, zoomIn, marker);
          break;
      }
      MapAgreeService.get().subscribe(item => {
        if (item.fermerAgreeDetails) {
          this.initMarkersColor();
          this.map.setView(
            new L.LatLng(18.079181214135577, -15.96642281860113),
            12
          )
        }
      })
    })
  }

  setNewView(coordinates, zoomIn, marker: L.Marker) {
    this.map.setView(coordinates, zoomIn);
     marker.setIcon(this.smallGreenIcon)

  }


  initMarkersColor() {

    if (this.markers.getLayers().length > 0) {

      for (let layer = 0; layer < this.markers.getLayers().length-1; layer++) {

        let mark: L.Marker = this.markers.getLayers()[layer] as L.Marker;
        mark.setIcon(this.smallPointtIcon)
  
      }
    let mark1: L.Marker = this.markers.getLayers()[this.markers.getLayers().length-1] as L.Marker;
    mark1.setIcon(this.smallIcon)
    }

  }

  addMarker(coordinates, coordinatesPre, id: string, zoom: boolean, index: number,hour: number, icon: string) {
    let Icon = new L.Icon({
      iconUrl : icon,
    });
    let vitesseinfo="" 
    let distinfo=""
    if ((index !== 0)&&(coordinatesPre!==null)){
      let dist= this.calculateDistance(coordinates, coordinatesPre)
      distinfo="<br/>Distance: "+dist+" km"
      if (hour!==null) {
        let vitesse = (dist/hour).toFixed(2)
        vitesseinfo="<br/>Vitesse: "+vitesse+" km/h"
      }
      
    }
    id=id+distinfo+""+vitesseinfo;
    let marker = L.marker(coordinates, { icon: Icon});
    if (index !== -1)
      marker.addEventListener("click", () => {
        //MapAgreeService.clickOnAgree(index, marker);
        // IndexService.clickOnMachine(index, marker);
      })
      var popup = L.popup().setContent(id);
      marker.addTo(this.map).bindPopup(popup)
      marker.on('mouseover',function(ev) {
        marker.openPopup();
      });
    this.markers.addLayer(marker);
    this.markers.addTo(this.map);
    if (zoom)
      this.map.setView(coordinates, 12);
  }
  
  calculateDistance(latA, latB) {
    
    let A=L.latLng(latA[0], latA[1])
    let B=L.latLng(latB[0], latB[1])
    
   
    let distanceKm = 0;

    
    if (latA !== undefined && latB !== undefined) {
        
        let dis = A.distanceTo(B);
        
        let distanceConversion = Number(((dis) / 1000).toFixed(3));

        distanceKm = distanceConversion;

        return distanceKm;
    }
    else {
        return 0;
    }

}
traceRoute(coordinates1, coordinates2){
  
  L.Routing.control({
    router: L.Routing.osrmv1({
        serviceUrl: `http://router.project-osrm.org/route/v1/`
    }),
    //showAlternatives: true,
    lineOptions: {styles: [{color: '#006233', weight: 7}], extendToWaypoints: false, missingRouteTolerance: 0},
    //fitSelectedRoutes: false,
    
    show: false,
    addWaypoints:false,
    //routeWhileDragging: true,
    waypoints: [
        L.latLng(coordinates1),
        L.latLng(coordinates2)
    ]
}).addTo(this.map);
}


  removeAllMarker() {
    this.markers.clearLayers();
  }
  resize() {
    this.map.invalidateSize()
  }
  focusOnMarker() {

  }

}

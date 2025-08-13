import { Component, OnInit } from '@angular/core';
import { MachineMapServices } from '../machineMap/machineMapServices';
import * as L from 'leaflet'
import 'leaflet.markercluster';
import "leaflet/dist/leaflet.css";


import 'leaflet-routing-machine';
import { MapAgreeService } from '../map-agree/MapAgreeService';
import { identifierModuleUrl } from '@angular/compiler';
import { IndexService } from '../index/IndexServices';

@Component({
  selector: 'app-machineMap',
  templateUrl: './machineMap.component.html',
  styleUrls: ['./machineMap.component.scss']
})
export class MachineMapComponent implements OnInit {
  machineMap: L.Map;
  machineMarkers: L.LayerGroup;
  machineWindow = window;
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

    this.machineMarkers = new L.LayerGroup();
    this.machineMap = new L.Map("machineMap");
    let machineLayer = new L.TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { minZoom: 9, attribution: "Web Admin" })
    machineLayer.addTo(this.machineMap);
    // var legend = new L.Control({position: 'topright'});
    // legend.onAdd = function (machineMap) {
    //     var div = L.DomUtil.create('div', 'info legend');
    //     div.innerHTML = document.getElementById("max").innerHTML;
    //     div.addEventListener("click", async () => {
    //       var mapid = document.getElementById("machineMap");
          
    //       if (document.fullscreenElement) {
    //         document.exitFullscreen()
    //       } else {
    //         mapid.requestFullscreen();
    //       }
    //     })
    //     return div; 
    // };  
    // legend.addTo(this.machineMap);
    this.machineMap.setView(
      new L.LatLng(18.079181214135577, -15.96642281860113),
      12
    )
  }

  ngOnInit() {
    this.initMap();
    MachineMapServices.getEmittedValue().subscribe(item => {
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
          this.machineMap.setView(
            new L.LatLng(18.079181214135577, -15.96642281860113),
            12
          )
        }
      })
    })
  }

  setNewView(coordinates, zoomIn, marker: L.Marker) {
    this.machineMap.setView(coordinates, zoomIn);
     marker.setIcon(this.smallGreenIcon)

  }

  initMarkersColor() {

    if (this.machineMarkers.getLayers().length > 0) {

      for (let layer = 0; layer < this.machineMarkers.getLayers().length-1; layer++) {

        let mark: L.Marker = this.machineMarkers.getLayers()[layer] as L.Marker;
        mark.setIcon(this.smallPointtIcon)
  
      }
    let mark1: L.Marker = this.machineMarkers.getLayers()[this.machineMarkers.getLayers().length-1] as L.Marker;
    mark1.setIcon(this.smallIcon)
    }
    


    // this.markers.getLayers().forEach(layer => {
    //   let mark: L.Marker = layer as L.Marker;
    //   // mark.getIcon() == this.smallPointtIcon
    //   mark.setIcon(this.smallPointtIcon)
    // })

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
        // MapAgreeService.clickOnAgree(index, marker);
        // IndexService.clickOnMachine(index, marker);
      })
      var popup = L.popup().setContent(id);
      marker.addTo(this.machineMap).bindPopup(popup)
      marker.on('mouseover',function(ev) {
        marker.openPopup();
      });
    this.machineMarkers.addLayer(marker);
    this.machineMarkers.addTo(this.machineMap);
    if (zoom)
      this.machineMap.setView(coordinates, 12);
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
}).addTo(this.machineMap);
}


  removeAllMarker() {
    this.machineMarkers.clearLayers();
  }
  resize() {
    this.machineMap.invalidateSize()
  }
  focusOnMarker() {

  } 

}

import { Component, Injectable, Input, Output, EventEmitter } from '@angular/core'
import { HttpClient } from '@angular/common/http';

@Injectable()
export class MachineMapServices {
    @Output() static fire: EventEmitter<any> = new EventEmitter();
    constructor() {
    }
    static addMarker(coordinates: number[], coordinatesPre: number[], id: string, zoom: boolean, index: number,hour: number, icon: string) {
        this.fire.emit({ "addMarker": true, coordinates, coordinatesPre, id, zoom, index, hour, icon });
    }
    static calculateDistance(latA: number[], latB: number[]) {
        this.fire.emit({ "calculateDistance": true, latA, latB});
    }
    
    static traceRoute(coordinates1: number[], coordinates2: number[]) {
        this.fire.emit({ "traceRoute": true, coordinates1, coordinates2 });
    }

    static getEmittedValue() {
        return this.fire;
    }

    static focusMarker() {
        this.fire.emit({ "focus": true })
    }

    static resize() {
        this.fire.emit({ "resize": true })
    }

    static removeAllMarkers() {
        this.fire.emit({ "removeMarker": true })
    }

    static initMap() {
        this.fire.emit({ "initMap": true })
    }

    static setNewView(coordinates: number[], zoom: number, marker) {
        this.fire.emit({ 'setNewView': true, coordinates, zoom, marker })
    }
}
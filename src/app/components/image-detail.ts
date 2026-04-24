import { Component, input } from '@angular/core';

@Component({
    selector: 'app-image-detail',
    standalone: true,
    templateUrl: './image-detail.html',
    styleUrl: './image-detail.css'
})
export class ImageDetail {
    image = input<string>("");
}
import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-images-list',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './images-list.html',
    styleUrl: './images-list.css'
})
export class ImagesList {

    images = input<string[]>([]);

    imageSelected = output<number>();
    imageAdded = output<string>();
    randomClicked = output<void>();

    newImage = signal("");

    selectImage(i: number) {
        this.imageSelected.emit(i);
    }

    addImage() {
        const value = this.newImage().trim();
        if (!value) return;

        this.imageAdded.emit(value);
        this.newImage.set("");
    }

    random() {
        this.randomClicked.emit();
    }

    getSrc(file: string): string {
        return file.startsWith('http') ? file : 'img/' + file;
    }
}
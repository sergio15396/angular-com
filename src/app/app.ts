import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Header } from './layout/header/header';

// Components nous per a l'exercici 3
import { ImagesList } from './components/images-list';
import { ImageDetail } from './components/image-detail';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    RouterOutlet,
    FormsModule,
    ImagesList,
    ImageDetail
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public readonly IMGS_PATH: string = "img/";

  // Estat de l'aplicació
  public imgFiles = signal<string[]>([]);
  public imgIdx = signal<number>(0);

  public loggedIn = signal<boolean>(false);
  public name = signal<string>("");

  public newImage = signal<string>("");

  constructor() {

    // SSR (Només accedim al localStorage si estem en el navegador)
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('imgFiles');

      if (data) {
        this.imgFiles.set(JSON.parse(data));
      }
    }
  }

  // LocalStorage
  private saveImages() {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'imgFiles',
        JSON.stringify(this.imgFiles())
      );
    }
  }

  // Imatge actual
  get imgFile(): string {
    const file = this.imgFiles()[this.imgIdx()];

    if (!file) return "";

    return file.startsWith('http')
      ? file
      : this.IMGS_PATH + file;
  }

  // Seleccionar imatge
  public selectImage(index: number) {
    this.imgIdx.set(index);
  }

  // Random image
  public onButtonClicked() {
    if (this.imgFiles().length === 0) return;

    this.imgIdx.set(
      Math.floor(Math.random() * this.imgFiles().length)
    );
  }

  // Afegir imatge 
  public addImage(value: string) {
    this.imgFiles.update(files => [...files, value]);
    this.saveImages();
  }

  // Login
  public login() {
    if (this.name().trim().length > 0) {
      this.loggedIn.set(true);
    }
  }
}
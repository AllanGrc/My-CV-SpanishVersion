import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LanguageService } from "../../services/language.service";

@Component({
  selector: "app-language-toggle",
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="btn btn-outline-primary btn-sm" 
      (click)="toggleLanguage()"
      [attr.aria-label]="languageService.isEnglish() ? 'Cambiar a español' : 'Switch to English'"
      [title]="languageService.isEnglish() ? 'Cambiar a español' : 'Switch to English'">
      
      <i class="fas fa-language"></i>
      <span class="ms-2">
        {{ languageService.isEnglish() ? "ES" : "EN" }}
      </span>
    </button>
  `
})
export class LanguageToggleComponent {
  constructor(public languageService: LanguageService) {
    console.log("🌍 LanguageToggleComponent cargado!");
  }
  
  toggleLanguage(): void {
    console.log("🖱️ Botón de idioma clickeado");
    this.languageService.toggleLanguage();
  }
}

import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

// Importa TODOS los componentes del CV
import { NavigationComponent } from './components/navigation/navigation.component'
import { ExperienceComponent } from "./components/experience/experience.component";
import { EducationComponent } from "./components/education/education.component";
import { SkillsComponent } from "./components/skills/skills.component";
import { CertificationsComponent } from "./components/certifications/certifications.component";
import { ReferencesComponent } from "./components/references/references.component";
import { FooterComponent } from "./components/footer/footer";

// Importa el selector de idioma
import { LanguageSwitcherComponent } from './components/language-switcher/language-switcher.component';

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavigationComponent,
    ExperienceComponent,
    EducationComponent,
    SkillsComponent,
    CertificationsComponent,
    ReferencesComponent,
    FooterComponent,
    LanguageSwitcherComponent  // ¡EL BOTÓN DE IDIOMA!
  ],
  templateUrl: "./app.component.html",
  styleUrl: "./app.scss"
})
export class App {
  title = "MiCvWebapp - Spanish Version";

  constructor() {
    console.log("🚀 APP COMPONENT INICIALIZADO CON TODOS LOS COMPONENTES + LANGUAGE SWITCHER");
  }
}

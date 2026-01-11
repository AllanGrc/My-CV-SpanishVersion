import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./footer.html",
  styleUrls: ["./footer.scss"]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  constructor() {
    console.log("✅ FooterComponent cargado!");
  }
  
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

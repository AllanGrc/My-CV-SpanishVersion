import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-test",
  standalone: true,
  imports: [CommonModule],
  template: `<p>✅ TEST COMPONENT FUNCIONA</p>`
})
export class TestComponent {
  constructor() {
    console.log("✅ TEST COMPONENT CARGADO!");
  }
}

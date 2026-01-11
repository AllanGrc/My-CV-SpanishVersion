import { Component } from '@angular/core';

@Component({
  selector: 'app-language-switcher',
  template: `
    <div class="language-switcher">
      <a href="https://allangrc.github.io/My-CV-EnglishVersion/" 
         class="btn-language-switcher"
         title="View in English"
         target="_self">
        <span class="flag-icon">🇺🇸</span>
        <span class="language-text">English Version</span>
      </a>
    </div>
  `,
  styles: [`
    .language-switcher {
      /* POSICIÓN IZQUIERDA - Debajo del nombre "Allan García" */
      position: fixed;
      top: 80px;    /* Suficiente espacio para no tapar el nombre */
      left: 30pxpx;    /* Esquina izquierda */
      z-index: 99999;
    }
    
    .btn-language-switcher {
      display: inline-flex;
      align-items: center;
      padding: 10px 16px;
      background-color: white;
      color: #0d6efd;
      text-decoration: none;
      border-radius: 25px;
      border: 2px solid #0d6efd;
      font-weight: 600;
      font-size: 0.9rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;
    }
    
    .btn-language-switcher:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      background-color: #f8f9fa;
      text-decoration: none;
    }
    
    .btn-language-switcher:active {
      transform: translateY(-1px);
    }
    
    .flag-icon {
      font-size: 1.2rem;
      margin-right: 8px;
    }
    
    .language-text {
      white-space: nowrap;
    }
    
    /* Si el nombre está más alto, ajustamos */
    @media (min-width: 1200px) {
      .language-switcher {
        top: 80px;  /* Más espacio en pantallas grandes */
        left: 30pxpx;
      }
    }
    
    /* Para pantallas medianas */
    @media (max-width: 1200px) {
      .language-switcher {
        top: 80px;
        left: 30pxpx;
      }
    }
    
    /* Para tablets */
    @media (max-width: 992px) {
      .language-switcher {
        top: 80px;
        left: 30pxpx;
      }
      
      .btn-language-switcher {
        padding: 8px 14px;
        font-size: 0.85rem;
      }
      
      .flag-icon {
        font-size: 1.1rem;
        margin-right: 6px;
      }
    }
    
    /* Para móviles */
    @media (max-width: 768px) {
      .language-switcher {
        top: 80px;
        left: 30pxpx;
      }
      
      .btn-language-switcher {
        padding: 6px 12px;
        font-size: 0.8rem;
      }
      
      .flag-icon {
        font-size: 1rem;
        margin-right: 5px;
      }
    }
    
    /* Para móviles pequeños */
    @media (max-width: 576px) {
      .language-switcher {
        top: 80px;
        left: 30pxpx;
      }
      
      .btn-language-switcher {
        padding: 5px 10px;
      }
      
      .language-text {
        display: none;
      }
      
      .flag-icon {
        margin-right: 0;
        font-size: 1.3rem;
      }
    }
    
    /* Para móviles muy pequeños */
    @media (max-width: 400px) {
      .language-switcher {
        top: 80px;
        left: 30pxpx;
      }
      
      .btn-language-switcher {
        padding: 4px 8px;
        min-width: 40px;
        min-height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
      }
      
      .flag-icon {
        font-size: 1.4rem;
      }
    }
    
    /* Si aún tapa algo, ajustar en tiempo real con esta clase */
    .language-switcher.adjust-up {
      top: 80px !important;
    }
    
    .language-switcher.adjust-down {
      top: 80px !important;
    }
    
    .language-switcher.adjust-left {
      left: 30pxpx !important;
    }
    
    .language-switcher.adjust-right {
      left: 30pxpx !important;
    }
  `]
})
export class LanguageSwitcherComponent {
  constructor() {
    console.log('🌐 Language Switcher - Spanish Version loaded');
  }
}






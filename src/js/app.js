import { ParticleEngine } from './utils/ParticleEngine.js';
import { ScrollReveal } from './utils/ScrollReveal.js';
import { Router } from './router.js';

import { HomeView } from './views/HomeView.js';
import { HowItWorksView } from './views/HowItWorksView.js';
import { AnalyzerView } from './views/AnalyzerView.js';
import { StudentView } from './views/StudentView.js';

import { DocumentModel } from './models/DocumentModel.js';
import { AnalysisModel } from './models/AnalysisModel.js';
import { StudyModel } from './models/StudyModel.js';

import { AnalyzerController } from './controllers/AnalyzerController.js';
import { StudentController } from './controllers/StudentController.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Global Utilities
    const particles = new ParticleEngine('particle-canvas');
    const scrollReveal = new ScrollReveal();

    // Singleton Models
    const docModel = new DocumentModel();
    const analysisModel = new AnalysisModel();
    const studyModel = new StudyModel();

    // 2. Mobile Menu
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
    
    // Close menu on link click
    navLinks.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            navLinks.classList.remove('show');
        }
    });

    // 3. Define Routes (Factory pattern for view instantiation)
    const routes = {
        '#home': () => {
           const view = new HomeView();
           view.render();
           scrollReveal.update();
           return view;
        },
        '#how-it-works': () => {
           const view = new HowItWorksView();
           view.render();
           scrollReveal.update();
           return view;
        },
        '#analyzer': () => {
           const view = new AnalyzerView();
           const ctrl = new AnalyzerController(docModel, analysisModel, view);
           scrollReveal.update();
           return view;
        },
        '#student': () => {
           const view = new StudentView();
           const ctrl = new StudentController(docModel, studyModel, view);
           scrollReveal.update();
           return view;
        }
    };

    // 4. Start Router
    const router = new Router(routes);
});

import { Routes } from '@angular/router';
import { FormularioComponent } from './components/formulario/formulario.component';
import { TablaComponent } from './components/tabla/tabla.component';

export const routes: Routes = [
    { path: 'tabla', component: TablaComponent },
    { path: 'formulario', component: FormularioComponent },
    { path: '', redirectTo: 'tabla', pathMatch: 'full' }
];
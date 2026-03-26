import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Computadoras } from '../../Entidad/computadoras';

@Component({
  selector: 'app-guardar',
  imports: [FormsModule],
  templateUrl: './guardar.html',
  styleUrl: './guardar.css',
})
export class Guardar {

  constructor(private router: Router, private service: Servidor) {}

  compu : Computadoras = new Computadoras();

  guardar(){
    this.service.guardarCompu(this.compu).subscribe(() => {
      this.router.navigate(['listar']);
    });
  }

  cancelar(){
    this.router.navigate(['listar']);
  }
  
}

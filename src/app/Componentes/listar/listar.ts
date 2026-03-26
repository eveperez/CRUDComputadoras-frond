import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Computadoras } from '../../Entidad/computadoras';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';

@Component({
  selector: 'app-listar',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar {

  constructor(private router: Router, private service: Servidor) {}

  compu : Computadoras = new Computadoras();

  computadoras !: Computadoras[];

  ngOnInit(): void {
    this.listar();
  }

  listar(){
    this.service.listarCompu().subscribe((data) => {
      console.log('DATOS RECIBIDOS:', data);
      this.computadoras = data;
    });
  }

  eliminar(compu: Computadoras){
    this.service.eliminarCompu(compu.id).subscribe(() => {
      this.listar();
    });
  }

  editar(compu: Computadoras){
    localStorage.setItem('id', compu.id.toString());
    this.router.navigate(['editar', compu.id]);
  }

}

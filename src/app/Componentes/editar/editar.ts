import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Computadoras } from '../../Entidad/computadoras';

@Component({
  selector: 'app-editar',
  imports: [FormsModule],
  templateUrl: './editar.html',
  styleUrl: './editar.css',
})
export class Editar {

  constructor(private router: Router, private service: Servidor) { }

  compu : Computadoras = new Computadoras();

  ngOnInit(): void {
    this.buscar();
  }

  buscar(){
    let id = localStorage.getItem('id');

    this.service.buscarCompu(Number(id)).subscribe((data) => {
      this.compu = data;
    });
  }
  
  editar(){
    this.service.editarCompu(this.compu).subscribe(() => {
      this.router.navigate(['listar']);
    });
  }

  cancelar(){
    this.router.navigate(['listar']);
  }

}

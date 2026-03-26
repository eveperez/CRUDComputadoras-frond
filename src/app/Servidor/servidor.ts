import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Computadoras } from '../Entidad/computadoras';

@Injectable({
  providedIn: 'root',
})
export class Servidor {

  constructor(private http: HttpClient) { }

  // Ruta de acceso a la clase CONTROLDORA del Spring
  private url = 'http://localhost:8001/api/Compu/';
  
  listarCompu(){
    return this.http.get<Computadoras[]>(this.url + 'listar');
  }

  guardarCompu(compu: Computadoras){
    return this.http.post(this.url + 'guardar', compu);
  }

  buscarCompu(id: number){
    return this.http.get<Computadoras>(this.url + 'buscar/' + id);
  }

  editarCompu(compu: Computadoras){
    return this.http.put(this.url + 'editar', compu);
  }

  eliminarCompu(id: number){
    return this.http.delete(this.url + 'eliminar/' + id);
  }


}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Client } from 'src/app/models/client-model';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss']
})
export class ClientComponent {
newClient : Client={
  idclient: '',
  nom: '',
  prenom: '',
  numero: '',
  age: ''
};
addClient() {
throw new Error('Method not implemented.');
}
  form!: FormGroup;
  clients!: Client[];
  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      nom: [''],
      prenom: [''],
      numero: [''],
      age: ['']
    });
  }
  ngOnInit(): void {
  this.clients = this.getClients();
  }


  
    getClients(): Client[] {
      return[ { 'idclient': '1', 'nom': 'John', 'prenom': 'Doe', 'numero': '123456789', 'age': '30' },
             { 'idclient': '2', 'nom': 'Jane', 'prenom': 'Doe', 'numero': '987654321', 'age': '25' },
             { 'idclient': '3', 'nom': 'Jim', 'prenom': 'Beam', 'numero': '456789123', 'age': '40' },
             { 'idclient': '4', 'nom': 'Jack', 'prenom': 'Daniels', 'numero': '321654987', 'age': '35' },
             { 'idclient': '5', 'nom': 'Johnny', 'prenom': 'Walker', 'numero': '654321789', 'age': '28' },
             { 'idclient': '6', 'nom': 'James', 'prenom': 'Bond', 'numero': '789123456', 'age': '45' },
             { 'idclient': '7', 'nom': 'Jill', 'prenom': 'Valentine', 'numero': '159753456', 'age': '32' },
  ]
    
  }

}

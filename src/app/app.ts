import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Contato {
  nome: string;
  telefone: string;
  email: string;
  editando?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  nome = '';
  telefone = '';
  email = '';

  contatos: Contato[] = [];

  inserir() {
    if (!this.nome || !this.telefone || !this.email) {
      alert('Preencha todos os campos!');
      return;
    }

    this.contatos.push({
      nome: this.nome,
      telefone: this.telefone,
      email: this.email,
      editando: false
    });

    this.nome = '';
    this.telefone = '';
    this.email = '';
  }

  excluir(index: number) {
    if (confirm('Deseja excluir?')) {
      this.contatos.splice(index, 1);
    }
  }

  editar(contato: Contato) {
    contato.editando = true;
  }

  salvar(contato: Contato) {
    if (!contato.nome || !contato.telefone || !contato.email) {
      alert('Preencha todos os campos!');
      return;
    }
    contato.editando = false;
  }
}
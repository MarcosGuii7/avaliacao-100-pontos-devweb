// src/pages/CrudProdutos.jsx
import { useEffect, useState } from "react";
import "./CrudProdutos.css";

const API_PRODUTOS = "http://localhost:4000/api/produtos";
const API_CATEGORIAS = "http://localhost:4000/api/categorias";
const API_MARCAS = "http://localhost:4000/api/marcas";

export default function CrudProdutos() {
  const [lista, setLista] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    descricao: "",
    categoria_id: "",
    marca_id: "",
    preco: "",
    estoque: "",
  });

  const emEdicao = form.id !== null;

  useEffect(() => {
    carregarProdutos();
    carregarCategorias();
    carregarMarcas();
  }, []);

  async function carregarProdutos() {
    const res = await fetch(API_PRODUTOS);
    const dados = await res.json();
    console.log(dados)
    setLista(dados || []);
  }

  async function carregarCategorias() {
    const res = await fetch(API_CATEGORIAS);
    const dados = await res.json();
    setCategorias(dados || []);
  }

  async function carregarMarcas() {
    const res = await fetch(API_MARCAS);
    const dados = await res.json();
    setMarcas(dados || []);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "", descricao: "", categoria_id: "", marca_id: "", preco: "", estoque: "", });
  }

  async function criarProduto() {
    const res = await fetch(API_PRODUTOS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria_id: Number(form.categoria_id),
        marca_id: Number(form.marca_id),
        preco: Number(form.preco),
        estoque: Number(form.estoque),
      }),
    });

    // algumas APIs retornam {id: X}; outras retornam o objeto completo
    const novo = await res.json();

    console.log(novo)

    // se sua API retornar só {id}, podemos recarregar a lista
    if (!novo || !novo.id) {
      await carregarProdutos();
    } else {
      // insere na lista local para sensação de velocidade
      setLista((antiga) => [novo, ...antiga]);
    }

    limparForm();
  }

  async function atualizarProduto() {
    const res = await fetch(`${API_PRODUTOS}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria_id: Number(form.categoria_id),
        marca_id: Number(form.marca_id),
        preco: Number(form.preco),
        estoque: Number(form.estoque),
      }),
    });

    const atualizado = await res.json();

    // se a API não devolver o objeto completo, recarregue a lista
    if (!atualizado || !atualizado.id) {
      await carregarProdutos();
    } else {
      setLista((itens) =>
        itens.map((p) => (p.id === atualizado.id ? atualizado : p))
      );
    }
    limparForm();
  }

  async function removerProduto(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover este produto?");
    if (!confirmar) return;

    await fetch(`${API_PRODUTOS}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((p) => p.id !== id));
  }

  function iniciarEdicao(cat) {
    setForm(cat);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim()) {
      alert("Nome do produto é obrigatório.");
      return;
    }
    if (emEdicao) atualizarProduto();
    else criarProduto();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Produtos</h2>
      <p className="crud__subtitle">CRUD simples de produtos consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome *</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Gabinete Montech AIR100"
            />
          </div>

          <div className="form-field">
            <label className="label">Descrição</label>
            <input
              className="input"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Ex: Formato ATX e com 4 Fans"
            />
          </div>

          <div className="form-field">
            <label className="label">Categoria</label>
            <select
              className="input"
              name="categoria_id"
              value={form.categoria_id}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="label">Marca</label>
            <select
              className="input"
              name="marca_id"
              value={form.marca_id}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {marcas.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="label">Preço</label>
            <input
              className="input"
              type="number"
              name="preco"
              value={form.preco}
              onChange={handleChange}
              placeholder="Ex: R$299,90"
            />
          </div>

          <div className="form-field">
            <label className="label">Estoque</label>
            <input
              className="input"
              type="number"
              name="estoque"
              value={form.estoque}
              onChange={handleChange}
              placeholder="Ex: 100"
            />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>

            <th className="th">Categoria</th>
            <th className="th">Marca</th>
            <th className="th">Preço</th>
            <th className="th">Estoque</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>— Nenhum produto cadastrado —</td>
            </tr>
          ) : (
            lista.map((p) => (
              <tr key={p.id}>
                <td className="td">{p.nome}</td>
                <td className="td">{p.categoria}</td>
                <td className="td">{p.marca}</td>
                <td className="td">{p.preco}</td>
                <td className="td">{p.estoque}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(p)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerProduto(p.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

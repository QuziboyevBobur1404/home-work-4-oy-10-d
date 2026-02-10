import { useState, useEffect } from "react";

function App() {
  const [info, setInfo] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const getData = () => {
    fetch("http://localhost:3000/get_all_products")
      .then((res) => res.json())
      .then((data) => setInfo(data));
  };
  useEffect(() => {
    getData();
  }, []);

  // add and update
  const addProduct = (e) => {
    e.preventDefault();
    if (editId) {
      fetch("http://localhost:3000/update_product/" + editId, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          desc,
          price,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message);
          getData();
          setTitle("");
          setDesc("");
          setPrice("");
        });
    } else {
      fetch("http://localhost:3000/add_product/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          desc,
          price,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message);
          getData();
          setTitle("");
          setDesc("");
          setPrice("");
        });
    }
  };
  // delete
  const deleteProduct = (id) => {
    fetch("http://localhost:3000/delete_product/" + id, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        getData();
        setTitle("");
        setDesc("");
        setPrice("");
      });
  };
  // edit

  const editProduct = (element) => {
    setTitle(element.title);
    setDesc(element.desc);
    setPrice(element.price);
    setEditId(element.id);
  };
  return (
    <div className="container">
      <h1>Todo List</h1>
      <h1 className="mt-3 mb-3">add todo</h1>
      <form onSubmit={addProduct}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="desc..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="price..."
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {editId ? "Update todo" : "Add todo"}
        </button>
      </form>
      <ul>
        {info.length > 0 &&
          info.map((item) => (
            <li
              key={item.id}
              className="d-flex align-items-center justify-content-between mb-3 bg-secondary-subtle p-3 rounded-1"
            >
              <div className="d-flex align-items-center gap-3">
                <h4>title:{item.title}</h4>
                <p>desc:{item.desc}</p>
                <p>price:{item.price}</p>
              </div>
              <div>
                <button
                  className="btn btn-warning"
                  onClick={() => editProduct(item)}
                >
                  edit
                </button>
                <button
                  className="btn btn-danger ms-2"
                  onClick={() => deleteProduct(item.id)}
                >
                  delete
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;

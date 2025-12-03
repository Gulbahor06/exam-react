import React, { useEffect, useState } from 'react'
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { Link } from 'react-router-dom';

export default function Catalog() {
  let [Todos , setTodos]=useState([])
  const [open ,setOpen]=useState(false)
  let api  = 'https://to-dos-api.softclub.tj/api/to-dos'
  let ImgUrl = "https://to-dos-api.softclub.tj/images"
  let [openImage, setOpenImage]=useState(false)

  const [openEdit, setOpenEdit]=useState(false)
  const [inpNameEdit,setInpNameEdit]=useState("")
  const [inpDescEdit,setInpDescEdit]=useState("")
  const [idx,setIdx]=useState(null)
  const [idx2,setIdx2]=useState(null)

  async function get() {
    try {
      let {data} = await axios.get(api);
      setTodos(data.data)
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteTodo(id) {
    try {
      await axios.delete(`${api}?id=${id}`)
      get()
    } catch (error) {
      console.error(error);
    }
  }

  async function addUser(e) {
    e.preventDefault();
    let formData = new FormData();
    formData.append("Name", e.target["addName"].value);
    formData.append("Description", e.target["addDesc"].value);
    const image = e.target["addImage"].files;
    for (let i = 0; i < image.length; i++) {
      formData.append("Images", image[i]);
    }

  try {
    await axios.post(api, formData);
    get();
    setOpen(false);
  } catch (error) {
    console.error(error);
  }
}

async function addImage(e) {
  e.preventDefault();
  let formData = new FormData();
  const image = e.target["inpImage"].files;
  for (let i = 0; i < image.length; i++) {
    formData.append("Images", image[i]);
  }

  try {
    await axios.post(`${api}/${idx2}/images`, formData);
    get();
  } catch (error) {
    console.error(error);
  }
}

async function editUser() {
  try {
    await axios.put(api, {
      name: inpNameEdit,
      description: inpDescEdit,
      id: idx,
    });
    get();
    setOpenEdit(false);
  } catch (error) {
    console.error(error);
  }
}

async function deleteImages(id) {
  try {
    await axios.delete(`${api}/images/${id}`);
    get();
  } catch (error) {
    console.error(error);
  }
}
  async function EditStatus(id) {
    try {
      await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
      get()
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    get()
  },[])

  return (
    <div>


     <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add User</DialogTitle>
        <form onSubmit={addUser}>
          <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField name="addName" label="Name" variant="outlined" />
            <TextField name="addDesc" label="Description" variant="outlined" />
            <input type="file" name="addImage" multiple />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Save</Button>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            value={inpNameEdit}
            onChange={(e) => setInpNameEdit(e.target.value)}
            label="Name"
          />
          <TextField
            value={inpDescEdit}
            onChange={(e) => setInpDescEdit(e.target.value)}
            label="Description"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button onClick={editUser} variant="contained">Update</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openImage} onClose={() => setOpenImage(false)}>
        <DialogTitle>Add Images</DialogTitle>

        <form onSubmit={addImage}>
          <DialogContent>
            <input type="file" name="inpImage" multiple />
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenImage(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Save</Button>
          </DialogActions>
        </form>
      </Dialog>

      <div className='px-[100px]'>
        <p className='text-[gray]'>Главная страница / Жилое</p>
        <h1 className='text-[40px] font-bold py-[50px]'>Каталог жилых строений</h1>

        <Button className="bg-[#F39C32]" variant="contained" onClick={() => setOpen(true)}>
          Add
        </Button>
      </div>

<div className=' flex flex-col-reverse justify-center items-center gap-[40px] px-[1px] sm:flex-row sm:items-start sm:justify-between sm:px-[100px] sm:gap-[30px] sm:py-[50px]'>
<div className="flex gap-10">
  <div className="w-72">

    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center cursor-pointer">
      <p className="font-semibold text-lg">Подкатегория</p>
      <p className="text-xl">⌄</p>
    </div>

    <div className="mt-4 pl-2">

      <p className="text-gray-600 text-sm mb-3 font-semibold">Дома и жилые строения</p>

      <div className="space-y-2 text-[15px] font-medium">
        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Дома</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Дома из профилированного бруса</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Дома из оцилиндрованного бруса</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Каркасные дома</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p className="text-orange-500 font-semibold">Дома из блока</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Дачи</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Коттеджи</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Виллы</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Усадьбы</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Особняки</p>
        </div>
      </div>

      <p className="text-gray-600 text-sm mt-6 mb-3 font-semibold">Коммерческие строения</p>

      <div className="space-y-2 text-[15px] font-medium">
        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Базы отдыха</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Гостиницы</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Рестораны</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Кафе</p>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <p className="text-orange-500 text-lg">›</p>
          <p>Магазины</p>
        </div>
      </div>

      <p className="text-gray-600 text-sm mt-6 mb-3 font-semibold">Садовые и хоз постройки</p>

      <div className="space-y-2 text-[15px] font-medium">
        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Деревянные бани из оцилиндрованного бруса</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Деревянные бани из профилированного бруса</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Каркасные конструкции</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Беседки</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Альтанки</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Гаражи</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Кухни</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Детские игровые площадки</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Деревянные детские домики</p>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 cursor-pointer">
          <p className="text-orange-500 text-lg">›</p>
          <p>Мангальные зоны и барбекю</p>
        </div>
      </div>
    </div>

    <div className="bg-white p-4 rounded-xl shadow mt-8 cursor-pointer">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-lg">Сортировать по:</p>
        <p className="text-xl">⌄</p>
      </div>

      <div className="mt-4 pl-2 space-y-3 text-[15px] font-medium">
        <p className="cursor-pointer hover:text-orange-500">Алфавиту</p>
        <p className="cursor-pointer hover:text-orange-500">Популярности</p>
        <p className="cursor-pointer hover:text-orange-500">Цене</p>
      </div>
    </div>

    <div className="bg-white p-4 rounded-xl shadow mt-6 cursor-pointer">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-lg">Площадь (м²):</p>
        <p className="text-xl">⌄</p>
      </div>

      <div className="mt-5">
        <input type="range" min="10" max="500" className="w-full accent-orange-500" />

        <div className="bg-gray-100 py-1 text-center rounded mt-3">
          <p className="font-semibold text-lg">268</p>
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <p>10</p>
          <p>500</p>
        </div>
      </div>
    </div>

    <div className="bg-white p-4 rounded-xl shadow mt-6 cursor-pointer">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-lg">Цена (грн):</p>
        <p className="text-xl">⌄</p>
      </div>

      <div className="mt-5">
        <input type="range" min="1000000" max="5000000" className="w-full accent-orange-500" />

        <div className="bg-gray-100 py-1 text-center rounded mt-3">
          <p className="font-semibold text-lg">2 680 000</p>
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <p>1 000 000</p>
          <p>5 000 000</p>
        </div>
      </div>
    </div>

  </div>

  <div className="flex-1"></div>
</div>

<div className='flex flex-wrap justify-center gap-[30px]' >
      {Todos.map((tod) => {
  return (
    <div key={tod.id} className='shadow-2xl p-[10px] rounded-[8px] '>

      {tod.images.map((image) => {
        return (
          <div key={image.id}>
            <img
              style={{ width: "250px", height: "180px" }}
              src={`${ImgUrl}/${image.imageName}`}
              alt=""
            />
            <button onClick={() => deleteImages(image.id)}>
              Delete Images
            </button>
          </div>
        );
      })}

      <h1 className='font-bold'>{tod.name}</h1>
      <p>{tod.description}</p>
      <div>
        {tod.isCompleted ? "active" : "inactive"}
      </div>
      <Link to={`/info/${tod.id}`}>
      <button className='bg-[#F39C32] px-[10px] mt-[20px] py-[5px] rounded-[4px] text-white' >Ознакомиться</button>
      </Link>

      <button
        onClick={() => {
          setOpenImage(!openImage);
          setIdx2(tod.id);
        }}
      >
        ➕
      </button>

      <button onClick={() => deleteTodo(tod.id)}>🗑️</button>

      <button
        onClick={() => {
          setOpenEdit(true);
          setIdx(tod.id);
          setInpNameEdit(tod.name);
          setInpDescEdit(tod.description);
        }}
      >
        📝
      </button>

      <input
        checked={tod.isCompleted}
        onChange={() => EditStatus(tod.id)}
        type="checkbox"
      />
    </div>
  );
})}
</div>
    </div>
    </div>
  )
}


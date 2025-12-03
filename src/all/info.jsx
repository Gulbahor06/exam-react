import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import info1 from "../assets/smt.png"
import info2 from "../assets/smt1.png"
import info3 from "../assets/smt2.png"
import info4 from "../assets/smt3.png"
import info5 from "../assets/smt4.png"
import info6 from "../assets/smt5.png"
import info7 from "../assets/smt6.png"
import info8 from "../assets/smt7.png"
import iimg6 from '../assets/Rectangle 325.png'
import iimg7 from '../assets/фото.png'

const Info = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  async function getById() {
    try {
      const res = await axios.get(
        `https://to-dos-api.softclub.tj/api/to-dos/${id}`
      );
      setData(res.data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getById();
  }, [id]);

  return (
    <div>
    <div className='flex flex-col sm:flex-row items-center justify-center gap-[50px] sm:px-[100px]'>
      <div>
      <p className='text-[gray] py-[30px]'>Главная страница / Жилое / Вариант ST-56 «Barcelona»</p>
      <h1 className='text-center sm:font-bold text-[50px] py-[20px]'>{data?.name}</h1>
      <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className='w-[900px]' alt="image" />
      <div className='bg-[white] py-[50px] px-[50px] shadow-2xl w-fit rounded-2xl relative top-[-80px]'>
      <h1 className='text-[20px]'>{data?.description}</h1>
      <p>Стоимость строения зависит от комплектации</p>
      <button className='bg-[#F39C32] px-[10px] mt-[20px] py-[5px] rounded-[4px] text-white'>Получить точный расчет</button>
      </div>
      </div>
      <div className='flex flex-row justify-center gap-[10px]  sm:flex-col items-center gap-[30px]'>
          <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className=' w-[70px] sm:w-[170px]' alt="image" />
          <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className=' w-[70px] sm:w-[170px]' alt="image" />
          <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className=' w-[70px] sm:w-[170px]' alt="image" />
          <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className=' w-[70px] sm:w-[170px] ' alt="image" />
      </div>
    </div>
    <div className=' mt-[50px] sm:relative sm:top-[-180px] sm:left-[800px] bg-white sm:mt-[1px] shadow-2xl w-fit p-[20px] rounded-2xl'>
      <p className='text-[20px]'>Закажите консультацию, если сомневаетесь</p>
      <div className='flex items-end gap-[30px]'>
        <input className='border-1 border-gray-400 p-[10px] rounded-2xl' type="text" placeholder='+38 XXX XXX XX XX'/>
      <button className='bg-[#F39C32] px-[10px] mt-[20px] py-[5px] rounded-[4px] text-white'>Получить точный расчет</button>
      </div>
    </div>
    <div className='bg-white w-[95%] m-auto shadow-2xl mt-[50px] py-[20px] px-[50px] rounded-2xl mb-[50px] mx:w-fit ' >
      <h1 className='font-bold text-[24px]'>Характеристика <br /> строения:</h1>
      <div>
      <div className='flex flex-col py-[30px] sm:flex-row items-center justify-between sm:px-[100px]'>
        <div>
        <div className='flex items-center gap-[40px] text-[20px] border-b-2 border-t-2 border-[#E7D8C7] py-[10px]'>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M38.5436 20.3691C38.7044 20.3693 38.8585 20.4331 38.9723 20.5469C39.0862 20.6607 39.15 20.8155 39.15 20.9766V22.6309C39.15 22.7919 39.0861 22.9467 38.9723 23.0605C38.8586 23.1741 38.7043 23.2382 38.5436 23.2383C38.3827 23.2383 38.2277 23.1742 38.1139 23.0605C38 22.9467 37.9362 22.7919 37.9362 22.6309V20.9766C37.9362 20.8155 38 20.6607 38.1139 20.5469C38.2278 20.433 38.3826 20.3691 38.5436 20.3691Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M36.8715 0.0498047C37.4758 0.0498198 38.0555 0.289496 38.4828 0.716797C38.9101 1.1441 39.1498 1.72383 39.1498 2.32812V11.5547C39.1497 11.7156 39.0858 11.8696 38.972 11.9834C38.8582 12.0973 38.7034 12.1611 38.5424 12.1611C38.3815 12.161 38.2274 12.0971 38.1136 11.9834C37.9999 11.8696 37.936 11.7156 37.9359 11.5547V2.32812C37.9359 2.04588 37.824 1.77477 37.6244 1.5752C37.4248 1.37562 37.1537 1.26369 36.8715 1.26367H2.32849C2.04625 1.26369 1.77514 1.37562 1.57556 1.5752C1.37598 1.77477 1.26405 2.04588 1.26404 2.32812V36.8711C1.26405 37.1533 1.37598 37.4244 1.57556 37.624C1.77514 37.8236 2.04625 37.9355 2.32849 37.9355H36.8715C37.1537 37.9355 37.4248 37.8236 37.6244 37.624C37.824 37.4244 37.9359 37.1533 37.9359 36.8711V26.5303C37.936 26.3694 37.9999 26.2154 38.1136 26.1016C38.2274 25.9878 38.3815 25.923 38.5424 25.9229C38.7034 25.9229 38.8582 25.9877 38.972 26.1016C39.0858 26.2154 39.1497 26.3694 39.1498 26.5303V36.8711C39.1498 37.4754 38.9101 38.0551 38.4828 38.4824C38.0555 38.9097 37.4758 39.1494 36.8715 39.1494H2.32849C1.7242 39.1494 1.14446 38.9097 0.717163 38.4824C0.289862 38.0551 0.0501861 37.4754 0.0501709 36.8711V2.32812C0.0501857 1.72383 0.289861 1.1441 0.717163 0.716797C1.14446 0.289495 1.7242 0.0498195 2.32849 0.0498047H36.8715Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M38.5436 14.8477C38.7044 14.8478 38.8585 14.9117 38.9723 15.0254C39.0862 15.1393 39.15 15.2941 39.15 15.4551V17.0762C39.1499 17.237 39.086 17.3911 38.9723 17.5049C38.8585 17.6186 38.7044 17.6825 38.5436 17.6826C38.3826 17.6826 38.2278 17.6187 38.1139 17.5049C38.0002 17.3911 37.9362 17.237 37.9362 17.0762V15.4551C37.9362 15.2941 38 15.1393 38.1139 15.0254C38.2278 14.9115 38.3826 14.8477 38.5436 14.8477Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8561 6.74219C32.0152 6.74361 32.1674 6.80739 32.2799 6.91992C32.3924 7.03246 32.4562 7.18461 32.4576 7.34375C32.459 7.50276 32.3981 7.65604 32.2877 7.77051L22.4811 17.5771C22.3672 17.691 22.2124 17.7548 22.0514 17.7549C21.9315 17.7548 21.8142 17.719 21.7145 17.6523C21.6148 17.5856 21.5368 17.4907 21.4908 17.3799C21.445 17.2691 21.4333 17.1469 21.4567 17.0293C21.4801 16.9117 21.5379 16.8036 21.6227 16.7188L31.4293 6.91211C31.5438 6.80176 31.6971 6.74081 31.8561 6.74219Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8566 6.73535C32.0176 6.73535 32.1724 6.79922 32.2863 6.91309C32.4 7.02693 32.464 7.18182 32.464 7.34277V12.5029C32.464 12.664 32.4001 12.8188 32.2863 12.9326C32.1724 13.0465 32.0176 13.1104 31.8566 13.1104C31.6958 13.1103 31.5416 13.0462 31.4279 12.9326C31.314 12.8188 31.2491 12.664 31.2491 12.5029V7.94922H26.6964C26.5354 7.94922 26.3806 7.88535 26.2667 7.77148C26.153 7.65774 26.0891 7.50362 26.089 7.34277C26.089 7.18175 26.1529 7.02695 26.2667 6.91309C26.3806 6.79922 26.5354 6.73535 26.6964 6.73535H31.8566Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M17.1471 21.4512C17.3062 21.4526 17.4584 21.5164 17.5709 21.6289C17.6835 21.7414 17.7472 21.8936 17.7487 22.0527C17.75 22.2117 17.6891 22.365 17.5787 22.4795L7.77209 32.2861C7.65826 32.4 7.50342 32.4638 7.34241 32.4639C7.22247 32.4638 7.10521 32.428 7.00549 32.3613C6.90578 32.2946 6.82777 32.1997 6.78186 32.0889C6.73606 31.9781 6.72429 31.8559 6.74768 31.7383C6.77114 31.6207 6.82889 31.5126 6.9137 31.4277L16.7203 21.6211C16.8348 21.5107 16.9881 21.4498 17.1471 21.4512Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M7.34338 26.0889C7.42281 26.0889 7.50143 26.1044 7.57483 26.1348C7.64848 26.1653 7.71572 26.2102 7.77209 26.2666C7.82847 26.323 7.87342 26.3902 7.90393 26.4639C7.93434 26.5374 7.94983 26.6167 7.94983 26.6963V31.249H12.5035C12.6646 31.249 12.8194 31.3139 12.9332 31.4277C13.0469 31.5415 13.1109 31.6956 13.111 31.8564C13.111 32.0175 13.0471 32.1723 12.9332 32.2861C12.8194 32.4 12.6646 32.4639 12.5035 32.4639H7.34338C7.18243 32.4639 7.02754 32.3999 6.9137 32.2861C6.79983 32.1723 6.73596 32.0175 6.73596 31.8564V26.6963C6.73596 26.6167 6.75145 26.5374 6.78186 26.4639C6.81237 26.3902 6.85732 26.323 6.9137 26.2666C6.97008 26.2102 7.0373 26.1653 7.11096 26.1348C7.18451 26.1044 7.26379 26.0889 7.34338 26.0889Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
</svg>
<p>20м²</p>
        </div>
        <div className=' flex items-center gap-[40px] text-[20px]  border-b-2 border-[#E7D8C7] py-[10px]' >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M38.5436 20.3691C38.7044 20.3693 38.8585 20.4331 38.9723 20.5469C39.0862 20.6607 39.15 20.8155 39.15 20.9766V22.6309C39.15 22.7919 39.0861 22.9467 38.9723 23.0605C38.8586 23.1741 38.7043 23.2382 38.5436 23.2383C38.3827 23.2383 38.2277 23.1742 38.1139 23.0605C38 22.9467 37.9362 22.7919 37.9362 22.6309V20.9766C37.9362 20.8155 38 20.6607 38.1139 20.5469C38.2278 20.433 38.3826 20.3691 38.5436 20.3691Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M36.8715 0.0498047C37.4758 0.0498198 38.0555 0.289496 38.4828 0.716797C38.9101 1.1441 39.1498 1.72383 39.1498 2.32812V11.5547C39.1497 11.7156 39.0858 11.8696 38.972 11.9834C38.8582 12.0973 38.7034 12.1611 38.5424 12.1611C38.3815 12.161 38.2274 12.0971 38.1136 11.9834C37.9999 11.8696 37.936 11.7156 37.9359 11.5547V2.32812C37.9359 2.04588 37.824 1.77477 37.6244 1.5752C37.4248 1.37562 37.1537 1.26369 36.8715 1.26367H2.32849C2.04625 1.26369 1.77514 1.37562 1.57556 1.5752C1.37598 1.77477 1.26405 2.04588 1.26404 2.32812V36.8711C1.26405 37.1533 1.37598 37.4244 1.57556 37.624C1.77514 37.8236 2.04625 37.9355 2.32849 37.9355H36.8715C37.1537 37.9355 37.4248 37.8236 37.6244 37.624C37.824 37.4244 37.9359 37.1533 37.9359 36.8711V26.5303C37.936 26.3694 37.9999 26.2154 38.1136 26.1016C38.2274 25.9878 38.3815 25.923 38.5424 25.9229C38.7034 25.9229 38.8582 25.9877 38.972 26.1016C39.0858 26.2154 39.1497 26.3694 39.1498 26.5303V36.8711C39.1498 37.4754 38.9101 38.0551 38.4828 38.4824C38.0555 38.9097 37.4758 39.1494 36.8715 39.1494H2.32849C1.7242 39.1494 1.14446 38.9097 0.717163 38.4824C0.289862 38.0551 0.0501861 37.4754 0.0501709 36.8711V2.32812C0.0501857 1.72383 0.289861 1.1441 0.717163 0.716797C1.14446 0.289495 1.7242 0.0498195 2.32849 0.0498047H36.8715Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M38.5436 14.8477C38.7044 14.8478 38.8585 14.9117 38.9723 15.0254C39.0862 15.1393 39.15 15.2941 39.15 15.4551V17.0762C39.1499 17.237 39.086 17.3911 38.9723 17.5049C38.8585 17.6186 38.7044 17.6825 38.5436 17.6826C38.3826 17.6826 38.2278 17.6187 38.1139 17.5049C38.0002 17.3911 37.9362 17.237 37.9362 17.0762V15.4551C37.9362 15.2941 38 15.1393 38.1139 15.0254C38.2278 14.9115 38.3826 14.8477 38.5436 14.8477Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8561 6.74219C32.0152 6.74361 32.1674 6.80739 32.2799 6.91992C32.3924 7.03246 32.4562 7.18461 32.4576 7.34375C32.459 7.50276 32.3981 7.65604 32.2877 7.77051L22.4811 17.5771C22.3672 17.691 22.2124 17.7548 22.0514 17.7549C21.9315 17.7548 21.8142 17.719 21.7145 17.6523C21.6148 17.5856 21.5368 17.4907 21.4908 17.3799C21.445 17.2691 21.4333 17.1469 21.4567 17.0293C21.4801 16.9117 21.5379 16.8036 21.6227 16.7188L31.4293 6.91211C31.5438 6.80176 31.6971 6.74081 31.8561 6.74219Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8566 6.73535C32.0176 6.73535 32.1724 6.79922 32.2863 6.91309C32.4 7.02693 32.464 7.18182 32.464 7.34277V12.5029C32.464 12.664 32.4001 12.8188 32.2863 12.9326C32.1724 13.0465 32.0176 13.1104 31.8566 13.1104C31.6958 13.1103 31.5416 13.0462 31.4279 12.9326C31.314 12.8188 31.2491 12.664 31.2491 12.5029V7.94922H26.6964C26.5354 7.94922 26.3806 7.88535 26.2667 7.77148C26.153 7.65774 26.0891 7.50362 26.089 7.34277C26.089 7.18175 26.1529 7.02695 26.2667 6.91309C26.3806 6.79922 26.5354 6.73535 26.6964 6.73535H31.8566Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M17.1471 21.4512C17.3062 21.4526 17.4584 21.5164 17.5709 21.6289C17.6835 21.7414 17.7472 21.8936 17.7487 22.0527C17.75 22.2117 17.6891 22.365 17.5787 22.4795L7.77209 32.2861C7.65826 32.4 7.50342 32.4638 7.34241 32.4639C7.22247 32.4638 7.10521 32.428 7.00549 32.3613C6.90578 32.2946 6.82777 32.1997 6.78186 32.0889C6.73606 31.9781 6.72429 31.8559 6.74768 31.7383C6.77114 31.6207 6.82889 31.5126 6.9137 31.4277L16.7203 21.6211C16.8348 21.5107 16.9881 21.4498 17.1471 21.4512Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M7.34338 26.0889C7.42281 26.0889 7.50143 26.1044 7.57483 26.1348C7.64848 26.1653 7.71572 26.2102 7.77209 26.2666C7.82847 26.323 7.87342 26.3902 7.90393 26.4639C7.93434 26.5374 7.94983 26.6167 7.94983 26.6963V31.249H12.5035C12.6646 31.249 12.8194 31.3139 12.9332 31.4277C13.0469 31.5415 13.1109 31.6956 13.111 31.8564C13.111 32.0175 13.0471 32.1723 12.9332 32.2861C12.8194 32.4 12.6646 32.4639 12.5035 32.4639H7.34338C7.18243 32.4639 7.02754 32.3999 6.9137 32.2861C6.79983 32.1723 6.73596 32.0175 6.73596 31.8564V26.6963C6.73596 26.6167 6.75145 26.5374 6.78186 26.4639C6.81237 26.3902 6.85732 26.323 6.9137 26.2666C6.97008 26.2102 7.0373 26.1653 7.11096 26.1348C7.18451 26.1044 7.26379 26.0889 7.34338 26.0889Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
</svg>
<p>2 этажа</p>
        </div>
        <div className='flex items-center gap-[40px] text-[20px]  border-b-2 border-[#E7D8C7] py-[10px]' >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M38.5436 20.3691C38.7044 20.3693 38.8585 20.4331 38.9723 20.5469C39.0862 20.6607 39.15 20.8155 39.15 20.9766V22.6309C39.15 22.7919 39.0861 22.9467 38.9723 23.0605C38.8586 23.1741 38.7043 23.2382 38.5436 23.2383C38.3827 23.2383 38.2277 23.1742 38.1139 23.0605C38 22.9467 37.9362 22.7919 37.9362 22.6309V20.9766C37.9362 20.8155 38 20.6607 38.1139 20.5469C38.2278 20.433 38.3826 20.3691 38.5436 20.3691Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M36.8715 0.0498047C37.4758 0.0498198 38.0555 0.289496 38.4828 0.716797C38.9101 1.1441 39.1498 1.72383 39.1498 2.32812V11.5547C39.1497 11.7156 39.0858 11.8696 38.972 11.9834C38.8582 12.0973 38.7034 12.1611 38.5424 12.1611C38.3815 12.161 38.2274 12.0971 38.1136 11.9834C37.9999 11.8696 37.936 11.7156 37.9359 11.5547V2.32812C37.9359 2.04588 37.824 1.77477 37.6244 1.5752C37.4248 1.37562 37.1537 1.26369 36.8715 1.26367H2.32849C2.04625 1.26369 1.77514 1.37562 1.57556 1.5752C1.37598 1.77477 1.26405 2.04588 1.26404 2.32812V36.8711C1.26405 37.1533 1.37598 37.4244 1.57556 37.624C1.77514 37.8236 2.04625 37.9355 2.32849 37.9355H36.8715C37.1537 37.9355 37.4248 37.8236 37.6244 37.624C37.824 37.4244 37.9359 37.1533 37.9359 36.8711V26.5303C37.936 26.3694 37.9999 26.2154 38.1136 26.1016C38.2274 25.9878 38.3815 25.923 38.5424 25.9229C38.7034 25.9229 38.8582 25.9877 38.972 26.1016C39.0858 26.2154 39.1497 26.3694 39.1498 26.5303V36.8711C39.1498 37.4754 38.9101 38.0551 38.4828 38.4824C38.0555 38.9097 37.4758 39.1494 36.8715 39.1494H2.32849C1.7242 39.1494 1.14446 38.9097 0.717163 38.4824C0.289862 38.0551 0.0501861 37.4754 0.0501709 36.8711V2.32812C0.0501857 1.72383 0.289861 1.1441 0.717163 0.716797C1.14446 0.289495 1.7242 0.0498195 2.32849 0.0498047H36.8715Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M38.5436 14.8477C38.7044 14.8478 38.8585 14.9117 38.9723 15.0254C39.0862 15.1393 39.15 15.2941 39.15 15.4551V17.0762C39.1499 17.237 39.086 17.3911 38.9723 17.5049C38.8585 17.6186 38.7044 17.6825 38.5436 17.6826C38.3826 17.6826 38.2278 17.6187 38.1139 17.5049C38.0002 17.3911 37.9362 17.237 37.9362 17.0762V15.4551C37.9362 15.2941 38 15.1393 38.1139 15.0254C38.2278 14.9115 38.3826 14.8477 38.5436 14.8477Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8561 6.74219C32.0152 6.74361 32.1674 6.80739 32.2799 6.91992C32.3924 7.03246 32.4562 7.18461 32.4576 7.34375C32.459 7.50276 32.3981 7.65604 32.2877 7.77051L22.4811 17.5771C22.3672 17.691 22.2124 17.7548 22.0514 17.7549C21.9315 17.7548 21.8142 17.719 21.7145 17.6523C21.6148 17.5856 21.5368 17.4907 21.4908 17.3799C21.445 17.2691 21.4333 17.1469 21.4567 17.0293C21.4801 16.9117 21.5379 16.8036 21.6227 16.7188L31.4293 6.91211C31.5438 6.80176 31.6971 6.74081 31.8561 6.74219Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M31.8566 6.73535C32.0176 6.73535 32.1724 6.79922 32.2863 6.91309C32.4 7.02693 32.464 7.18182 32.464 7.34277V12.5029C32.464 12.664 32.4001 12.8188 32.2863 12.9326C32.1724 13.0465 32.0176 13.1104 31.8566 13.1104C31.6958 13.1103 31.5416 13.0462 31.4279 12.9326C31.314 12.8188 31.2491 12.664 31.2491 12.5029V7.94922H26.6964C26.5354 7.94922 26.3806 7.88535 26.2667 7.77148C26.153 7.65774 26.0891 7.50362 26.089 7.34277C26.089 7.18175 26.1529 7.02695 26.2667 6.91309C26.3806 6.79922 26.5354 6.73535 26.6964 6.73535H31.8566Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M17.1471 21.4512C17.3062 21.4526 17.4584 21.5164 17.5709 21.6289C17.6835 21.7414 17.7472 21.8936 17.7487 22.0527C17.75 22.2117 17.6891 22.365 17.5787 22.4795L7.77209 32.2861C7.65826 32.4 7.50342 32.4638 7.34241 32.4639C7.22247 32.4638 7.10521 32.428 7.00549 32.3613C6.90578 32.2946 6.82777 32.1997 6.78186 32.0889C6.73606 31.9781 6.72429 31.8559 6.74768 31.7383C6.77114 31.6207 6.82889 31.5126 6.9137 31.4277L16.7203 21.6211C16.8348 21.5107 16.9881 21.4498 17.1471 21.4512Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
<path d="M7.34338 26.0889C7.42281 26.0889 7.50143 26.1044 7.57483 26.1348C7.64848 26.1653 7.71572 26.2102 7.77209 26.2666C7.82847 26.323 7.87342 26.3902 7.90393 26.4639C7.93434 26.5374 7.94983 26.6167 7.94983 26.6963V31.249H12.5035C12.6646 31.249 12.8194 31.3139 12.9332 31.4277C13.0469 31.5415 13.1109 31.6956 13.111 31.8564C13.111 32.0175 13.0471 32.1723 12.9332 32.2861C12.8194 32.4 12.6646 32.4639 12.5035 32.4639H7.34338C7.18243 32.4639 7.02754 32.3999 6.9137 32.2861C6.79983 32.1723 6.73596 32.0175 6.73596 31.8564V26.6963C6.73596 26.6167 6.75145 26.5374 6.78186 26.4639C6.81237 26.3902 6.85732 26.323 6.9137 26.2666C6.97008 26.2102 7.0373 26.1653 7.11096 26.1348C7.18451 26.1044 7.26379 26.0889 7.34338 26.0889Z" fill="#CB8734" stroke="#CB8734" stroke-width="0.1"/>
</svg>
<p>4x5м</p>
        </div>
        </div>
        <div className='flex flex-col sm:flex-row items-center gap-[50px]'>
        <img src={`https://to-dos-api.softclub.tj/images/${data?.images?.[0]?.imageName}`} className=' w-[270px] sm:w-[470px]' alt="" />
        <div>
          <p className='text-[20px]'>Barcelona</p>
          <p className='font-bold'>Технологии:
Дом из газоблока и кирпича</p>
<p className='font-bold'>Сроки строительства:
30 дней</p>
        </div>
        </div>
      </div>
      <div>
        <div>
        <div className='flex flex-col sm:flex-row justify-between'>
          <p className=' pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Фундамент</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Стиль</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Окна и входные двери
</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Внутренняя отделка</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Кровля</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Фасад</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Электросеть</p>
<p className='pt-[10px] flex items-center gap-[10px]'><svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75L5.75 5.75L0.75 10.75" stroke="#CB8734" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>Процесс работы</p>
        </div>
        </div>
      </div>
    </div>
     </div>
     <div className='hidden sm:block px-[100px]  '>
      <h1 className='text-[36px] font-bold py-[20px]'>Фундамент</h1>
      <img src={info1} alt="" />
      <h1 className='text-[36px] font-bold pt-[40px] py-[20px]'>Стиль</h1>
      <img src={info2} alt="" />
      <div className='py-[100px]'>
      <h1 className='text-[36px] font-bold pt-[40px] py-[20px]'>Окна и входные двери</h1>
      <div className='flex flex-col sm:flex-row gap-[40px]'>
        <img src={info3} alt="" />
        <img src={info4} alt="" />
      </div>
      </div>
      <div className='py-[100px]'>
      <h1 className='text-[36px] font-bold pt-[40px] py-[20px]'>Внутренняя отделка</h1>
      <div className='flex flex-col sm:flex-row gap-[40px]'>
        <img src={info5} alt="" />
        <img src={info6} alt="" />
      </div>
      </div>
      <h1 className='text-[36px] font-bold py-[20px]'>Кровля</h1>
      <img src={info7} alt="" />
      <h1 className='text-[36px] font-bold pt-[40px] py-[20px]'>Электросеть</h1>
      <img src={info8} alt="" />
     </div>
     <div className="bg-white p-6 lg:p-[20px] w-full max-w-[1170px] mx-auto mt-[100px] rounded-[8px]" style={{ boxShadow: '0px 0px 10px 0px #2B2A2814' }}>
             <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
               <div className="txt text-center lg:text-left">
                 <h1 className='text-[30px] font-[400]'>Закажите консультацию, <br className="lg:hidden" />если сомневаетесь</h1>
                 <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-[50px] mt-6">
                   <div className="flex items-center gap-[20px] border w-full sm:w-[390px] p-[20px] border-[#E7D8C7] rounded">
                     <img src={iimg6} alt="" />
                     <input type="text" className='outline-none w-full' placeholder='+38 XXX XXX XX XX' />
                   </div>
                   <button className='w-full sm:w-[200px] h-[68px] rounded-[4px] font-[700] bg-[#F39C32] text-white'>
                     Заказать
                   </button>
                 </div>
               </div>
               <img src={iimg7} alt="" className="w-full max-w-md lg:max-w-none" />
             </div>
           </div>
           <div className="min-h-screen bg-white py-16 px-8">
      <h2 className="text-4xl font-bold text-center mb-20">Процесс работы</h2>

      <div className="max-w-7xl mx-auto space-y-16 sm:block ">

  <div className="space-y-6 sm:flex sm:gap-[50px]">
    <div>
      <div className="bg-[#CB8734] text-white font-bold text-lg px-8 py-3 rounded-r-full shadow">
        Процесс 1
      </div>
      <p className="mt-3 text-lg font-medium text-gray-800">
        Процесс работы и сдача проекта
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 sm:flex">
      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h-4m-6 0H5"/></svg>
        </div>
        <p className="text-gray-700">Подготовка фундамента и материалов, конструкции.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-4-6l8 4"/></svg>
        </div>
        <p className="text-gray-700">Доставка на место и монтажные работы.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <p className="text-gray-700">Сдача проекта на месте и оплата оставшейся части суммы.</p>
      </div>
    </div>
  </div>

  <div className="space-y-6 sm:flex sm:gap-[50px]">
    <div>
      <div className="bg-[#CB8734] text-white font-bold text-lg px-8 py-3 rounded-r-full shadow">
        Процесс 2
      </div>
      <p className="mt-3 text-lg font-medium text-gray-800">
        Процесс работы и сдача проекта
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 sm:flex">
      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h-4m-6 0H5"/></svg>
        </div>
        <p className="text-gray-700">Подготовка фундамента и материалов, конструкции.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-4-6l8 4"/></svg>
        </div>
        <p className="text-gray-700">Доставка на место и монтажные работы.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <p className="text-gray-700">Сдача проекта на месте и оплата оставшейся части суммы.</p>
      </div>
    </div>
  </div>

  <div className="space-y-6 sm:flex sm:gap-[50px]">
    <div>
      <div className="bg-[#CB8734] text-white font-bold text-lg px-8 py-3 rounded-r-full shadow">
        Процесс 3
      </div>
      <p className="mt-3 text-lg font-medium text-gray-800">
        Процесс работы и сдача проекта
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 sm:flex">
      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h-4m-6 0H5"/></svg>
        </div>
        <p className="text-gray-700">Подготовка фундамента и материалов, конструкции.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-4-6l8 4"/></svg>
        </div>
        <p className="text-gray-700">Доставка на место и монтажные работы.</p>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-9 h-9 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <p className="text-gray-700">Сдача проекта на месте и оплата оставшейся части суммы.</p>
      </div>
    </div>
  </div>

</div>

    </div>
     </div>
  );
};

export default Info;
 
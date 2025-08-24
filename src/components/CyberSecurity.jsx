import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';

const CyberSecurity = () => {
    const [experts,setExperts] =useState([]);
    const [cart,setCart] = useState([]);

    useEffect(() =>{
        fetch('./experts.json')
        .then((res) => res.json())
        .then((data) =>{
            console.log(data);
            setExperts(data);
        });
        
    },[])

    const HandleCart = (data) =>{
        console.log("clicked experts",data);
        const existMember= cart.find((member) => member.id === data.id)

        if(!existMember){
            setCart((cart) => {
            const updatedCart = [...cart, data];
            console.log(updatedCart);
            return updatedCart;
    
            });
        }
        
        // setCart([...cart, data])
        //     console.log("hendle set",cart);

        
    }

    const totalCost = cart.reduce(
        (total,member) => total + member.salary , 0
    )

    

    return (
        <div className='flex'>
            <div className='w-8/3 grid grid-cols-3 gap-2 p-2'>
                {experts.map((member) => (
                    <div key={member.id} className=' bg-gray-200 rounded-md flex flex-col px-2 py-3 shadow-md text-center justify-between ' >
                        <div className='space-y-2' >
                            <img className='mx-auto rounded-full' src={member.img} alt="" />
                            <p className='text-lg font-semibold'>{member.name}</p>
                            <p><span className='font-semibold'>Age: </span> {member.age}</p>
                            <p><span className='font-semibold'>Designation: </span>{member.designation}</p>
                            <p><span className='font-semibold'>Address: </span>{member.address}</p>
                            <p><span className='font-semibold'>Salary: </span>${member.salary}</p>
                        </div>
                        <button
                        onClick={()=> HandleCart(member)}
                         className='mt-3 mb-3 flex justify-center items-center bg-blue-500 px-2 py-2 gap-2 text-white rounded-md'>
                        <ShoppingCart/><p>Add to List</p>
                        </button>
                    </div>
                ))}
            </div>
            <div className='ml-5 mt-2 w-full h-full bg-gray-300 rounded-md flex flex-col shadow-md text-center justify-between'>
                <div>
                    <p className='text-lg'>Expert Added: {cart.length}</p>
                    <p className='text-lg'>Total Cost: ${parseInt(totalCost)}</p>
                    <div className='mt-3'>
                        {cart.map((member) => (
                            <div className='rounded-md flex  bg-gray-100 gap-2 m-2 items-center' key={member.id}>
                                <img className='rounded-l-md size-20' src={member.img} alt="" />
                                <p className='text-xl ml-5'>{member.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <button className='mb-3 bg-blue-500 text-white rounded-md px-2 py-2'>Confirm List</button>
            </div>
        </div>
    );
};

export default CyberSecurity;
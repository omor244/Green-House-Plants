import { useContext, useRef } from "react";
import AuthContext from "../Component/Context/AuthContext";
import { toast } from "react-toastify";



const MyProfile = () => {
    const { user, updateprofile, setuser} = useContext(AuthContext)
    const dialogRef = useRef(null)

    

    const handelonsubmite = async e => {
         
        e.preventDefault()

        const name = e.target.name.value.trim() 
        const photo = e.target.photo.value.trim() 


        const updates = {};
        if (name) updates.displayName = name;
        if (photo) updates.photoURL = photo;

        if (Object.keys(updates).length === 0) {
        
            console.log("No changes provided.");
            return;
        }
        
        
        try {
          
            await updateprofile(updates);

            setuser((prev) => ({
                ...prev,
                ...(updates.displayName ? { displayName: updates.displayName } : {}),
                ...(updates.photoURL ? { photoURL: updates.photoURL } : {}),
            }));

       
            if (dialogRef.current && typeof dialogRef.current.close === "function") {
                dialogRef.current.close();
            }

            e.target.reset();

        } catch (err) {
         
            toast.error("Profile update failed:", err)
     
        }
    };
          
         

       
    


    return (
        <div className=" bg-base-300 pb-14">

            <div className=" relative border min-h-[500px] py-12 border-gray-600 rounded">
                <div className="w-32 border rounded-full absolute bottom-[-50px] left-8 h-32 ">
                    <img className="w-full rounded-full object-cover" src={user.photoURL} alt="" />
                </div>


            </div>


            <div className="flex w-11/12 mx-auto justify-between items-center">
                <div className="mt-24">
                    <h3 className="text-2xl px-10 font-bold ">Name : {user.displayName}</h3>
                    <p className="text-lg px-10 mt-2 text-gray-600">Email : {user.email}</p>

                </div>

                <div>
                    {/* Open the modal using document.getElementById('ID').showModal() method */}
                    <button className="btn mt-4 btn-primary " onClick={() => document.getElementById('my_modal_1').showModal()}>Update Profile</button>
                    <dialog id="my_modal_1" className="modal">
                        <div className="modal-box">
                    
                            <form onSubmit={handelonsubmite} className="card-body">
                                    <fieldset className="fieldset">
                                        <label className="label">Name</label>
                                    <input name="name" type="text" className="input w-full" placeholder="Your Name" />
                                    <label className="label">photo-URL</label>
                                    <input name="photo" type="text" className="input w-full" placeholder="photoURL" />
                                       
                                    <button className="btn btn-neutral mt-4">Update </button>
                                    </fieldset>
                               
                            </form>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>

        </div>
    );
};

export default MyProfile;
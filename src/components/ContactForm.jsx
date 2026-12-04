import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
function ContactForm({addContact, editingContact, updateContact}) {

    const { register, handleSubmit, reset,formState: { errors } } = useForm({
    defaultValues:{
        name: editingContact ?.name || "",
        email: editingContact ?.email || "",
        category: editingContact ?.category || "",
        favorite: editingContact ?.favorite || false,
    },
});
useEffect(() => {
    if (editingContact) {
        reset({
            name: editingContact.name,
            email: editingContact.email,
            category: editingContact.category ||"",
            favorite: editingContact.favorite || false,
        });
    }
}, [editingContact, reset]);

    const [success, setSuccess] = useState("");
    const onSubmit =(data) =>{
        if (editingContact) {
            updateContact({ ...data, id: editingContact.id });
        } else {
            addContact(data);
        }
        reset();
        setSuccess("Contact added successfully!");
        reset();
    };
    return (
        <div className="contact-form">
            <h2>Add New Contact</h2>
            {success && (
          <p className="success-message">{success}</p>
     )}
            <p className="form-description">
             Save a new contact to your directory.
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>

                <input 
                {...register("name", { required: "name is required" })}
                placeholder="Name"
                />
                {errors.name && <p>{errors.name.message}</p>}

                <input 

                {...register("email", {
                     required: "email is required",
                     pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please enter a valid email"
                     }
                     })}
                placeholder=" Enter Email"
                />
                {errors.email && <p>{errors.email.message}</p>}

                <select {...register("category")}>
                    <option value="">Select Category</option>
                    <option value="family">Family</option>
                    <option value="friends">Friends</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                </select>
                {errors.category && <p>{errors.category.message}</p>}
                <label className="favorite-label">
                    <input
                        type="checkbox"
                        className="favorite-checkbox"
                        {...register("favorite")}
                    />
                    mark as Favorite
                </label>

                <button type="submit">{editingContact ? "Update Contact" : "Add Contact"}</button>
            </form>
        </div>
    )
};
export default ContactForm;
function ContactCard({id,name, email, category, favorite, deleteContact,onEdit}) {
    return(
       < div className="contacts-card">
        <div className="card-header">
            <div className="avatar">
                {name.charAt(0).toUpperCase()}
            </div>
            {favorite && <span className="favorite">⭐</span>}
        </div>
           <div className="contact-details">
      < div className="detail-row">
      <span className="detail-label">Name:</span>
       <h3>{name}</h3>
  </div>
      <div className="detail-row">
      <span className="detail-label">Email:</span>
      <p>{email}</p>
      </div>

       <div className="detail-row">
       <span className="detail-label">Category:</span>
       <span className="category-badge">{category}</span>
       </div>
       </div>
           <button
           className="edit-btn"
           onClick={() => onEdit(id)}
       >
        Edit
       </button>
           <button
           className="delete-btn"
           onClick={() => deleteContact(id)}
       >
        Delete
        </button>
       </div>
    );
}
export default ContactCard;
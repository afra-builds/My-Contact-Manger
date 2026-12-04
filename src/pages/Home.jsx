function Home({ totalContacts, totalFavorites, totalCategories }) {
  return (
    <div className="Home-page">
      <h1>Welcome to ContactHub!</h1>
      <p>Manage all your contacts in one place.</p>
       <div className="stats-container">

        <div className="stats-card">
          <h3>Total Contacts</h3>
          <h2>{totalContacts}</h2>
        </div>

        <div className="stats-card">
          <h3>Favorites</h3>
          <h2>{totalFavorites}</h2>
        </div>

        <div className="stats-card">
          <h3>Categories</h3>
          <h2>{totalCategories}</h2>
        </div>

      </div>
    </div>
  );
}
export default Home;
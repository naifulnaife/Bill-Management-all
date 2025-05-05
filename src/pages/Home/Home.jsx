const Home = () => {
    return (
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold text-winterDark">Welcome to BillPay</h1>
        <p className="text-gray-600">Pay your utility bills quickly and securely.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <img src="https://upload.wikimedia.org/wikipedia/en/4/4c/DESCO_logo.png" alt="DESCO" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/en/7/74/NESCO_logo.png" alt="NESCO" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/f4/WASA_Logo_Bangladesh.png" alt="WASA" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/en/b/b4/Banglalion_logo.png" alt="Internet" className="h-16 mx-auto" />
        </div>
      </div>
    );
  };
  
  export default Home;
  
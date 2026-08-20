from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from pwdlib import PasswordHash
from starlette.responses import PlainTextResponse
from sqlalchemy.orm import Session, sessionmaker, DeclarativeBase
from sqlalchemy import Column, Integer, String, create_engine
app = FastAPI()

# Schema
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    name: str
    email: EmailStr

password_hash = PasswordHash.recommended()

# Database Model
class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)

# Database
DATABASE_URL = "mysql+pymysql://root:rootpassword@mysql:3306/fastapi"

engine = create_engine(DATABASE_URL)

Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Routes
@app.get("/", response_class=PlainTextResponse)
def root():
    return """                                                                                     
           @@@@                                                                                     
           @@**%@@@                                                                                 
            @@#++++@@@                                                                              
              @@++++++@@                                                                            
               @@+++++++@@                                                                          
                @@+++++++*@@                                                                        
                 @%+++++++++@@@                                                                     
                  @%+++++++++++@@@@                                                                 
                   @@++++++++++++++@@@                                                              
                     @%+++++++++++++++%@@                                                           
                      @@+++++++++++++++++@@@                                                        
                        @++++++++++++++++++#@@@@@ @@@@@*++++%@@@@      @@@@@@@@@                    
                        @@+++++++++++++++++++%@@%++++++++*@%**@@@@@%=-----------#@@                 
                         @@++++++++++++++++++++++++++++#@#%@@%--:::::::::::::::::-%@                
                          @@+++++++++++++++++++++++++*@@%-:::::::::::::::::::::::*@@                
                           @@+++++++++++++++++++++++@+--:::::::::::::::::::::-=@@@                  
                            @@++++++++++++++++++++%%--::::::::::::::::::::-*@@@                     
                             @*+++++++++++++++++#@--:::::::::::::::::::-#@@@                        
                             @@%++++++++++++++%@----=++--::::::::::::*@@@                           
                              @@##++++++++++@%-=@@.......*@#:::::::@@@                              
                              @@@++++++++*@=--@-...@@@@@+...@=::::@@                                
                               @*++++++*@--:-@:..@@@@@@@@@...@-:::::%@@                             
                               @+++++*@--:::=%..=@@@@@@@@@%..@-:::::::-*@@@                         
                              @@++++@%-:::::-@...@@@@@@@@@-..@-::::::::::--#@@                      
                              @%++*@@-:::::::=@...@@@@@@@...%%:::::::::::::::-@@                    
                              @*+%%%%:::::::::-@#.........+@=::::::::::::::::::=@@                  
                              @*@%#@-:::::::::::-*@@%%%@%+-::::::::::::::::::::::@@                 
                              @@%*#@-:::::::::::::::::::::::::@*--:::::::::::::::@@                 
                        @@    @@#@@#::::::::::::::::::::::::::-@@@@@=----:::::--@@@                 
                       @---@@@@@@@@=::::::::::::::::::::::::::-@     @@@@@@@@@@@                    
                       @@-:::-=@@@@-:::::::::::::::::::::::::::@@@@@@@@@%++%@                       
                        @@@-:::::::-++:::::::::::::::::::::::::@::::::::::-*@                       
                           @@@%=:::::::::::::::::::::::::::::::@-::::--+%@@@                        
                               @@@@%%%%%%+:::::::::::::::::::::+@@@@@@@@                            
                                  @-:::::::::::::::::::::::::::-@                                   
                                  @-:::::::::::::::::::::::::::-@                                   
                                  @=:::::::::::::::::::::::::::-@@                                  
                                  @%:::::::::::::::::::::::::::-@@                                  
                                  @@-::::::::::::::::::::::::::-@                                   
                                   @#::::::::::::::::::::::::::#@                                   
                                    @-:::::::::::::::::::::::::@@                                   
                                    @%::::::::::::::::::::::::@@                                    
                                     @-::::::::::::::::::::::@@                                     
                                     @@:::::%-:::::::::::::%@@@                                     
                                      @@::::*%-:::::::--=@%-:*@                                     
                                       @-:::-@@@@@@@@@@@@-:::-@                                     
                                       @@:::-@@         @*::::@@                                    
                                        @:::-@@         @%:::-@                                     
                                        @:::-@@         @*:::@@                                     
                                       @@::-@@          @-::@@                                      
                                       @@:=@@           @@@@@                                       
                                        @@@                                                                                                                                              
"""

@app.post("/users/")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    hashed_password = password_hash.hash(user.password)
    db_user = User(name=user.name, email=user.email, password_hash=hashed_password)

    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/users/")
def get_all_users(db: Session = Depends(get_db)):
    return db.query(User).all()

@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        return user
    raise HTTPException(status_code=404, detail="User not found")

@app.put("/users/{user_id}")
def update_user(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    db_user.name = user.name
    db_user.email = user.email
    db.commit()
    return {"message": "User updated successfully"}

@app.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(db_user)
    db.commit()
    return {"message": "User deleted successfully"}

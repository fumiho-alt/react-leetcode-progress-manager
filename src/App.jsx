import {useEffect, useState}from 'react'
import './App.css'
const API_BASE_URL="http://127.0.0.1:8000"
function App(){
  const[problems,setProblems]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [number,setNumber]=useState('')
  const[title,setTitle]=useState('')
  const[difficulty,setDifficulty]=useState('Easy')

  
    async function fetchProblems(){
      setLoading(true)
      setError('')
      try{
        const response=await fetch(`${API_BASE_URL}/problems`)
      
      if (!response.ok){
        throw new Error('データ取得に失敗しました')
      }
      const data =await response.json()
      setProblems(data.problems)
    } catch (error){
      setError(error.message);
    }finally{
      setLoading(false);
    }
  }
  useEffect(()=>{
    fetchProblems();
  },[])
  async function addProblem(e){
    e.preventDefault();
    setError('');
    const newProblem={
      number:Number(number),
      title:title,
      difficulty:difficulty,
      reproduced:"No",
    };
    try{
      const response=await fetch(`${API_BASE_URL}/problems`,{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify(newProblem),
      });
      if (!response.ok){
      
  throw new Error("問題の追加に失敗しました");
}
    setNumber('');
      setTitle('');
      setDifficulty('Easy');
      fetchProblems();
    }catch (err){
      setError(err.message)
    }
  }
async function markReproduced(problemNumber) {
  setError("");

  try {
    const response = await fetch(`${API_BASE_URL}/problems/${problemNumber}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reproduced: "Yes",
      }),
    });

    if (!response.ok) {
      throw new Error(`問題の更新に失敗しました: ${response.status}`);
    }

    fetchProblems();
  } catch (error) {
    setError(error.message);
  }
}
async function deleteProblem(problemNumber){
  setError("")
  try{
    const response=await fetch(`${API_BASE_URL}/problems/${problemNumber}`,{
      method:'DELETE',
    });
    if (!response.ok){
      
      throw new Error(`問題の削除に失敗しました:${response.status}`)
    }fetchProblems()
  }catch(err){
    setError(err.message)
  }
}
  

  return(
    <main className="app">
      <section className="hero">
     <p className="label">LeetCode Progress Manager</p>
    <h1>LeetCode 学習管理アプリ</h1>
    <p className="description">
      FastAPI+SQLite+Reactを使って、解いた問題、難易度、白紙再現状況を管理するCRUDアプリです。
    </p>
    </section> 
    <section className="card">
      <h2>問題を追加</h2>
      <form className="form" onSubmit={addProblem}>
       <input type="number"
      placeholder="問題番号"
      value={number}
      onChange={(e)=>setNumber(e.target.value)}
      required
      /> 
       <input 
      type="text"
      placeholder="問題名"
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      required/>
      <input 
        type="text"
        placeholder="難易度 Easy / Medium / Hard"
        value={difficulty}
        onChange={(e)=>setDifficulty(e.target.value)}
        required
        />
        <button type="submit">追加</button>
    
      </form>
    </section>
    <section className="card">
      <div className="section-header">
        <h2>問題一覧</h2>
        <button className="secondary-button"onClick={fetchProblems}>
          再読み込み
        </button>
      </div>
       {loading && <p className="status">読み込み中...</p>}
       {error && <p className="error">{error}</p>}
       {!loading && problems.length===0&&(
        <p className="status">まだ問題が登録されていません。</p>
       )}
      <div className="problem-list">
        {problems.map((problem)=>(
          <div className="problem-card" key={problem.number}>
            <div>
              <p className="problem-number">No.{problem.number}</p>
              <h3>{problem.title}</h3>
              <p className="meta">
                難易度:{problem.difficulty}/白紙再現:
                <span 
                 className={
                  problem.reproduced==="Yes"?"yes":"no"
                 }
                >
                  {problem.reproduced}
                  </span>

              </p>
            </div>
            <div className="actions">
              <button onClick={()=> markReproduced(problem.number)}>
                白紙再現済みにする
              </button>
              <button
                className="danger-button"
                onClick={() =>deleteProblem(problem.number)}
                >
                  削除
                </button>
            </div>

       
      </div>
        ))}
        </div>
        
    </section>
  </main>
  );
}
export default App;
      
     
    
 
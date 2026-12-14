{id:'p_mp18p1_x17',subj:'maths',name:"Year 13 June 2018 P1: Integration by substitution (Q13 (7 marks))",sub:'Extended answer with model answer',gen(){
  return{q:["Based on June 2018 · Q13 (7 marks). Write a full solution, then mark it against the model answer.", "Use a suitable substitution to show that the exact value of", "∫ from 0 to 2 of 2x√(x + 2) dx  is  (32/15)(2 + √2).  (7)"],
  p:[['A','Model answer',["Let u² = x + 2, so dx = 2u du; limits x = 0 → u = √2, x = 2 → u = 2", "2x√(x + 2) dx = 2(u² − 2) × u × 2u du = (4u⁴ − 8u²) du", "∫ (4u⁴ − 8u²) du = (4/5)u⁵ − (8/3)u³", "At u = 2: 128/5 − 64/3 = 64/15", "At u = √2: (16/5)√2 − (16/3)√2 = −(32/15)√2", "64/15 + (32/15)√2 = (32/15)(2 + √2)", "(Or u = x + 2: ∫ 2(u − 2)u^½ du = [(4/5)u^(5/2) − (8/3)u^(3/2)] from 2 to 4)"]]]};
}}

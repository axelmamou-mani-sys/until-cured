from math import comb
from fractions import Fraction as F
def tail(n,k,p):
 return sum(comb(n,i)*p**i*(100-p)**(n-i) for i in range(max(k,0),n+1))
def passprob(n,a,p,delta):
 return sum(comb(n,i)*p**i*(100-p)**(n-i)*tail(36-n,21-delta-i,p) for i in range(a-delta,n+1))
def check():
 options=[]
 for n in range(1,36):
  for a in range(1,n+1):
   if passprob(n,a,67,-1)*5<4*100**36:continue
   if passprob(n,a,40,1)*20>100**36:continue
   options.append((n+(36-n)*F(tail(n,a,40),100**n),n,a))
 score,n,a=min(options)
 assert (n,a)==(17,8) and abs(float(score)-23.8303545)<1e-6
 print(n,a,float(score),passprob(n,a,40,1)/100**36,passprob(n,a,67,-1)/100**36)
if __name__=="__main__":check()

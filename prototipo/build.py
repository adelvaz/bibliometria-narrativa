# Inserta ruta.js dentro del bloque del script principal (comparte sus funciones y constantes)
import re,sys
p='index.html';s=open(p,encoding='utf-8').read()
r=open('ruta.js',encoding='utf-8').read()
s=re.sub(r'/\*RUTA\*/.*?/\*FIN RUTA\*/|/\*RUTA\*/',lambda m:'/*RUTA*/\n'+r+'\n/*FIN RUTA*/',s,count=1,flags=re.S)
open(p,'w',encoding='utf-8').write(s)

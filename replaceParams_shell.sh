#!/bin/bash
sed -i "s/#IP_ADDR/$IP_ADDR/g"  `grep \#IP_ADDR -rl /etc/nginx/conf.d`
sed -i "s/#PBGATEWAY_PORT/$PBGATEWAY_PORT/g"  `grep \#PBGATEWAY_PORT -rl /etc/nginx/conf.d`
sed -i "s/#OPT_HOST/$OPT_HOST/g"  `grep \#OPT_HOST -rl /etc/nginx/conf.d`

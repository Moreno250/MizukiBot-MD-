#!/bin/bash

while :
do
clear

RED='\033[1;31m'
GREEN='\033[1;32m'
YELLOW='\033[1;33m'
CYAN='\033[1;36m'
RESET='\033[0m'

printf "$RED"
printf '%s\n' "       *    *    *    *"
printf '%s\n' "    *  MERRY CHRISTMAS  *"

printf "$GREEN"
printf '%s\n' "           /\ "
printf '%s\n' "          /  \ "
printf '%s\n' "         /----\ "
printf '%s\n' "        /      \ "
printf '%s\n' "       /--------\ "
printf '%s\n' "           ||"
printf '%s\n' "           ||"

printf "$YELLOW"
printf '%s\n' "   ========================="

printf "$RED"
printf '%s\n' "         MIZUKI BOT"

printf "$YELLOW"
printf '%s\n' "   ========================="

printf "$CYAN"
printf '%s\n' "        VERSION 7.0.1"

printf "$GREEN"
printf '%s\n' "      NATAL EDITION 2026"
printf '%s\n' "      * SISTEMA ONLINE *"

printf "$RED"
printf '%s\n' "   Ho Ho Ho! Feliz Natal!"

printf "$RESET"

node iniciar.js

printf "$RED"
printf '%s\n' "Bot desconectado! Reiniciando..."
printf "$RESET"

sleep 3
done
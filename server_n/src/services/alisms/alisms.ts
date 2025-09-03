// This file is auto-generated, don't edit it
import Dysmsapi, * as $Dysmsapi from '@alicloud/dysmsapi20170525';
import * as $OpenApi from '@alicloud/openapi-client';
import Console from '@alicloud/tea-console';
// import Env from '@alicloud/darabonba-env';
import Util from '@alicloud/tea-util';
import Time from '@darabonba/time';
import String from '@alicloud/darabonba-string';
import { IConfig } from '../../config.interface';
import { IMemberRow } from '../members/members.interface';

export class Client {
    // 使用AK&SK初始化账号Client  
    static createClient(accessKeyId: string, accessKeySecret: string): Dysmsapi {
        let config = new $OpenApi.Config({ });
        config.accessKeyId = accessKeyId;
        config.accessKeySecret = accessKeySecret;
        return new Dysmsapi(config);
    }

    static async main(member: IMemberRow, price: number, config: IConfig ): Promise<void> {
        const { ALIYUN_ACCESS_KEY_ID, ALIYUN_ACCESS_KEY_SECRET } = config.getAliSMSConfig();
        const client = Client.createClient(ALIYUN_ACCESS_KEY_ID, ALIYUN_ACCESS_KEY_SECRET);
        const phone = member.phone;
        // 1.发送短信
        let sendReq = new $Dysmsapi.SendSmsRequest({
            phoneNumbers: phone,
            signName: '昆山市玉山镇云栖足浴店',
            templateCode: 'SMS_485495750',
            templateParam: `{"c_name":"${member.name}","price":"${price}","c_price":"${member.price}"}`,
        });
        // console.log('test');
        let sendResp = await client.sendSms(sendReq);
        let code = sendResp.body?.code;
        if (!Util.equalString(code!, "OK")) {
            // console.log(`错误信息: ${sendResp.body?.message}`)
            Console.log(`错误信息: ${sendResp.body?.message}`);
            return ;
        }

        let bizId = sendResp.body?.bizId;
        // 2. 等待 10 秒后查询结果
        await Util.sleep(10000);
        // 3.查询结果
        let phoneNums = String.split(phone, ",", -1);

        for (let phoneNum of phoneNums) {
            let queryReq = new $Dysmsapi.QuerySendDetailsRequest({
                phoneNumber: Util.assertAsString(phoneNum),
                bizId: bizId,
                sendDate: Time.format("yyyyMMdd"),
                pageSize: 10,
                currentPage: 1,
            });
            let queryResp = await client.querySendDetails(queryReq);
            let dtos = queryResp.body?.smsSendDetailDTOs?.smsSendDetailDTO;
            // 打印结果

            for (let dto of dtos!) {
                if (Util.equalString(`${dto.sendStatus}`, "3")) {
                // console.log(`${dto.phoneNum} 发送成功，接收时间: ${dto.receiveDate}`)
                  Console.log(`${dto.phoneNum} 发送成功，接收时间: ${dto.receiveDate}`);
                } else if (Util.equalString(`${dto.sendStatus}`, "2")) {
                // console.log(dto)
                // console.log(`${dto.phoneNum} 发送失败`)
                  Console.log(`${dto.phoneNum} 发送失败`);
                } else {
                    // console.log(`${dto.phoneNum} 正在发送中...`)
                  Console.log(`${dto.phoneNum} 正在发送中...`);
                }

            }
        }
    }
}

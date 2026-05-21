package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.JiankangdanganEntity;
import com.cl.entity.view.JiankangdanganView;
import com.cl.entity.ChongwuxinxiEntity;

import com.cl.service.JiankangdanganService;
import com.cl.service.ChongwuxinxiService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;


/**
 * 健康档案
 * 后端接口
 * @author
 * @email
 * @date 2025-12-25 16:00:00
 */
@RestController
@RequestMapping("/jiankangdangan")
public class JiankangdanganController {
    @Autowired
    private JiankangdanganService jiankangdanganService;

    @Autowired
    private ChongwuxinxiService chongwuxinxiService;






    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,JiankangdanganEntity jiankangdangan,
                  HttpServletRequest request){
        EntityWrapper<JiankangdanganEntity> ew = new EntityWrapper<JiankangdanganEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己宠物的健康档案
        if("yonghu".equals(tableName) && userId != null) {
            // 查询当前用户拥有的宠物ID列表
            List<Long> chongwuIds = getUserChongwuIds(userId);

            if(chongwuIds != null && !chongwuIds.isEmpty()) {
                ew.in("chongwu_id", chongwuIds);
            } else {
                // 如果用户没有宠物，返回空列表
                ew.eq("chongwu_id", -1L); // 不存在的ID，确保返回空
            }
        }

        PageUtils page = jiankangdanganService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, jiankangdangan), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,JiankangdanganEntity jiankangdangan,
                  HttpServletRequest request){
        EntityWrapper<JiankangdanganEntity> ew = new EntityWrapper<JiankangdanganEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己宠物的健康档案
        if("yonghu".equals(tableName) && userId != null) {
            // 查询当前用户拥有的宠物ID列表
            List<Long> chongwuIds = getUserChongwuIds(userId);

            if(chongwuIds != null && !chongwuIds.isEmpty()) {
                ew.in("chongwu_id", chongwuIds);
            } else {
                // 如果用户没有宠物，返回空列表
                ew.eq("chongwu_id", -1L);
            }
        }

        PageUtils page = jiankangdanganService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, jiankangdangan), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( JiankangdanganEntity jiankangdangan){
        EntityWrapper<JiankangdanganEntity> ew = new EntityWrapper<JiankangdanganEntity>();
        ew.allEq(MPUtil.allEQMapPre( jiankangdangan, "jiankangdangan"));
        return R.ok().put("data", jiankangdanganService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(JiankangdanganEntity jiankangdangan){
        EntityWrapper< JiankangdanganEntity> ew = new EntityWrapper< JiankangdanganEntity>();
        ew.allEq(MPUtil.allEQMapPre( jiankangdangan, "jiankangdangan"));
        JiankangdanganView jiankangdanganView =  jiankangdanganService.selectView(ew);
        return R.ok("查询健康档案成功").put("data", jiankangdanganView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id, HttpServletRequest request){
        JiankangdanganEntity jiankangdangan = jiankangdanganService.selectById(id);

        // 权限验证：普通用户只能查看自己宠物的健康档案
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(jiankangdangan != null && !isUserChongwu(userId, jiankangdangan.getChongwuId())) {
                return R.error("无权查看他人宠物的健康档案");
            }
        }

        jiankangdangan = jiankangdanganService.selectView(new EntityWrapper<JiankangdanganEntity>().eq("id", id));
        return R.ok().put("data", jiankangdangan);
    }

    /**
     * 前端详情
     */
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id, HttpServletRequest request){
        JiankangdanganEntity jiankangdangan = jiankangdanganService.selectById(id);

        // 权限验证：普通用户只能查看自己宠物的健康档案
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(jiankangdangan != null && !isUserChongwu(userId, jiankangdangan.getChongwuId())) {
                return R.error("无权查看他人宠物的健康档案");
            }
        }

        jiankangdangan = jiankangdanganService.selectView(new EntityWrapper<JiankangdanganEntity>().eq("id", id));
        return R.ok().put("data", jiankangdangan);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody JiankangdanganEntity jiankangdangan, HttpServletRequest request){
        jiankangdangan.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 权限验证：普通用户只能为自己的宠物创建健康档案


        //ValidatorUtils.validateEntity(jiankangdangan);
        jiankangdanganService.insert(jiankangdangan);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody JiankangdanganEntity jiankangdangan, HttpServletRequest request){
        jiankangdangan.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());



        //ValidatorUtils.validateEntity(jiankangdangan);
        jiankangdanganService.insert(jiankangdangan);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody JiankangdanganEntity jiankangdangan, HttpServletRequest request){
        // 权限验证：普通用户只能修改自己宠物的健康档案
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            JiankangdanganEntity entity = jiankangdanganService.selectById(jiankangdangan.getId());
            if(entity != null && !isUserChongwu(userId, entity.getChongwuId())) {
                return R.error("无权修改他人宠物的健康档案");
            }
        }

        //ValidatorUtils.validateEntity(jiankangdangan);
        jiankangdanganService.updateById(jiankangdangan);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids, HttpServletRequest request){
        // 权限验证：普通用户只能删除自己宠物的健康档案
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            for(Long id : ids) {
                JiankangdanganEntity entity = jiankangdanganService.selectById(id);
                if(entity != null && !isUserChongwu(userId, entity.getChongwuId())) {
                    return R.error("无权删除他人宠物的健康档案");
                }
            }
        }

        jiankangdanganService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    /**
     * 获取用户的宠物ID列表
     */
    private List<Long> getUserChongwuIds(Long userId) {
        EntityWrapper<ChongwuxinxiEntity> wrapper = new EntityWrapper<ChongwuxinxiEntity>();
        wrapper.eq("userid", userId);
        List<ChongwuxinxiEntity> chongwuList = chongwuxinxiService.selectList(wrapper);

        if(chongwuList != null && !chongwuList.isEmpty()) {
            return chongwuList.stream()
                    .map(ChongwuxinxiEntity::getId)
                    .collect(Collectors.toList());
        }
        return new ArrayList<>();
    }

    /**
     * 判断宠物是否属于该用户
     */
    private boolean isUserChongwu(Long userId, Long chongwuId) {
        if(chongwuId == null) {
            return false;
        }
        ChongwuxinxiEntity chongwu = chongwuxinxiService.selectById(chongwuId);
        return chongwu != null && userId.equals(chongwu.getUserid());
    }









}